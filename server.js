// PacketLens Backend — Wireshark/tshark Intrusion Detection Engine
// Streams real packet data via WebSocket; falls back to realistic mock data
import { createServer } from 'node:http';
import { WebSocketServer } from 'ws';
import { spawn } from 'node:child_process';
import { execSync } from 'node:child_process';

const PORT = 3001;
const server = createServer();
const wss = new WebSocketServer({ server });
const clients = new Set();

let packetIdCounter = 1;
let tsharkProcess = null;
let mockInterval = null;

// ─── JSON stream parser state ─────────────────────────────────────────────────
let bufferStr = '';
let insideArray = false;
let objectDepth = 0;
let objectStart = -1;
let inString = false;
let inEscape = false;

// ─── Threat Detection State ───────────────────────────────────────────────────
const portScanTracker = new Map(); // srcIP → { ports: Set, firstSeen: number }
const floodTracker    = new Map(); // srcIP → { count: number, windowStart: number }
const alertCooldown   = new Set(); // dedup keys

const SUSPICIOUS_PORTS = new Set([4444, 1337, 31337, 6666, 6667, 9001, 1234, 666, 5555, 7777, 8888, 2222, 12345, 3000, 4000]);
const PORT_SCAN_THRESHOLD = 6;
const PORT_SCAN_WINDOW_MS = 5000;
const FLOOD_THRESHOLD = 40;
const FLOOD_WINDOW_MS = 1000;

function detectThreatLevel(srcIP, dstPort, protocol, length, protoList) {
  const now = Date.now();
  const portNum = parseInt(dstPort) || 0;

  if (SUSPICIOUS_PORTS.has(portNum)) return 'critical';

  // Port scan detection
  if (srcIP && srcIP !== '0.0.0.0') {
    if (!portScanTracker.has(srcIP)) portScanTracker.set(srcIP, { ports: new Set(), firstSeen: now });
    const scan = portScanTracker.get(srcIP);
    if (now - scan.firstSeen > PORT_SCAN_WINDOW_MS) { scan.ports.clear(); scan.firstSeen = now; }
    if (portNum > 0) scan.ports.add(portNum);
    if (scan.ports.size >= PORT_SCAN_THRESHOLD) return 'high';
  }

  // Flood detection
  if (srcIP && srcIP !== '0.0.0.0') {
    if (!floodTracker.has(srcIP)) floodTracker.set(srcIP, { count: 0, windowStart: now });
    const flood = floodTracker.get(srcIP);
    if (now - flood.windowStart > FLOOD_WINDOW_MS) { flood.count = 0; flood.windowStart = now; }
    flood.count++;
    if (flood.count >= FLOOD_THRESHOLD) return 'high';
  }

  // Large packets on encrypted/standard ports are normal (QUIC, TLS, video, etc.)
  const encryptedPort = dstPort === '443' || srcPort === '443' || dstPort === '80' || srcPort === '80';
  if (length > 1400 && !protoList.includes('tls') && !protoList.includes('ssl') && !protoList.includes('quic') && !encryptedPort) return 'medium';
  if (protocol === 'ICMP') return 'low';
  if (portNum > 0 && portNum < 1024 && !['80','443','53','22','25','110','143'].includes(dstPort)) return 'low';
  return 'safe';
}

function generateAlerts(packet) {
  const alerts = [];
  const srcIP = packet.tshark?.ip?.src;
  const dstPort = parseInt(packet.tshark?.tcp?.dstPort || packet.tshark?.udp?.dstPort || '0');

  if (packet.threatLevel === 'critical' && srcIP) {
    const key = `crit-${srcIP}-${dstPort}`;
    if (!alertCooldown.has(key)) {
      alertCooldown.add(key);
      setTimeout(() => alertCooldown.delete(key), 60000);
      alerts.push({
        id: `alert-${Date.now()}-c`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
        severity: 'critical',
        title: 'Suspicious Port Connection',
        description: `Connection to port ${dstPort} (known C2/backdoor) from ${srcIP}`,
        source: srcIP,
        rule: 'RULE:SUSPICIOUS_PORT',
      });
    }
  }

  if (packet.threatLevel === 'high' && srcIP) {
    const scan = portScanTracker.get(srcIP);
    if (scan?.ports.size >= PORT_SCAN_THRESHOLD) {
      const key = `scan-${srcIP}`;
      if (!alertCooldown.has(key)) {
        alertCooldown.add(key);
        setTimeout(() => alertCooldown.delete(key), 30000);
        alerts.push({
          id: `alert-${Date.now()}-ps`,
          timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
          severity: 'warning',
          title: 'Port Scan Detected',
          description: `Host ${srcIP} probed ${scan.ports.size} distinct ports in <5s`,
          source: srcIP,
          rule: 'RULE:PORT_SCAN',
        });
      }
    }
    const flood = floodTracker.get(srcIP);
    if (flood?.count >= FLOOD_THRESHOLD) {
      const key = `flood-${srcIP}`;
      if (!alertCooldown.has(key)) {
        alertCooldown.add(key);
        setTimeout(() => alertCooldown.delete(key), 15000);
        alerts.push({
          id: `alert-${Date.now()}-fl`,
          timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
          severity: 'error',
          title: 'Traffic Flood Detected',
          description: `${flood.count} packets/sec from ${srcIP} — potential DoS attack`,
          source: srcIP,
          rule: 'RULE:FLOOD_DETECT',
        });
      }
    }
  }
  return alerts;
}

// ─── tshark Path Detection ────────────────────────────────────────────────────
function findTshark() {
  const candidates = [
    '/Applications/Wireshark.app/Contents/MacOS/tshark',
    '/opt/homebrew/bin/tshark',
    '/usr/local/bin/tshark',
    '/usr/bin/tshark',
    'tshark',
  ];
  for (const p of candidates) {
    try { execSync(`"${p}" --version`, { stdio: 'ignore', timeout: 3000 }); return p; } catch {}
  }
  return null;
}

// ─── tshark JSON Streaming Parser ────────────────────────────────────────────
function processStreamChunk(chunk, iface) {
  for (let i = 0; i < chunk.length; i++) {
    const c = chunk[i];
    if (inEscape) { inEscape = false; bufferStr += c; continue; }
    if (c === '\\' && inString) { inEscape = true; bufferStr += c; continue; }
    if (c === '"') { inString = !inString; bufferStr += c; continue; }
    if (inString) { bufferStr += c; continue; }

    if (!insideArray && c === '[') { insideArray = true; bufferStr = ''; continue; }
    bufferStr += c;

    if (c === '{') {
      if (objectDepth === 0) objectStart = bufferStr.length - 1;
      objectDepth++;
    } else if (c === '}') {
      objectDepth--;
      if (objectDepth === 0 && objectStart >= 0) {
        const objStr = bufferStr.slice(objectStart);
        bufferStr = ''; objectStart = -1;
        try {
          const json = JSON.parse(objStr);
          const packet = parseTsharkJSON(json);
          if (packet) {
            onFirstRealPacket(iface); // flip to LIVE on first real parsed packet
            const alerts = generateAlerts(packet);
            broadcast({ type: 'packet', data: packet });
            alerts.forEach(a => broadcast({ type: 'alert', data: a }));
          }
        } catch { /* skip malformed */ }
      }
    }
    if (bufferStr.length > 500000) bufferStr = bufferStr.slice(-10000);
  }
}

// ─── tshark JSON → PacketLens Packet ─────────────────────────────────────────
function parseTsharkJSON(json) {
  const layers = json?._source?.layers;
  if (!layers) return null;

  const frame = layers.frame  || {};
  const eth   = layers.eth    || {};
  const ip    = layers.ip     || {};
  const ipv6  = layers.ipv6   || {};   // IPv6 support
  const tcp   = layers.tcp    || {};
  const udp   = layers.udp    || {};
  const dns   = layers.dns    || {};
  const http  = layers.http   || {};
  const icmp  = layers.icmp   || {};
  const icmpv6= layers.icmpv6 || {};
  const arp   = layers.arp    || {};

  // Prefer IPv4; fall back to IPv6 addresses
  const srcIP = ip['ip.src'] || ipv6['ipv6.src'] || '';
  const dstIP = ip['ip.dst'] || ipv6['ipv6.dst'] || '';
  const isIPv6 = !ip['ip.src'] && !!ipv6['ipv6.src'];
  const srcPort = tcp['tcp.srcport'] || udp['udp.srcport'] || '';
  const dstPort = tcp['tcp.dstport'] || udp['udp.dstport'] || '';
  const protoStr = frame['frame.protocols'] || '';
  const protos   = protoStr.split(':');
  const length   = parseInt(frame['frame.len'] || '0');

  let protocol = 'OTHER', info = '';
  if (protos.includes('http')) {
    protocol = 'HTTP';
    info = http['http.request.method']
      ? `${http['http.request.method']} ${http['http.host'] || ''}${http['http.request.uri'] || ''}`
      : 'HTTP Response';
  } else if (protos.includes('quic')) {
    // QUIC = HTTP/3 over UDP 443 — very common browser traffic
    protocol = 'QUIC'; info = `QUIC (HTTP/3) ${srcPort} → ${dstPort}`;
  } else if (protos.includes('tls') || protos.includes('ssl')) {
    protocol = 'HTTPS'; info = 'TLS Encrypted';
  } else if (protos.includes('dns')) {
    protocol = 'DNS'; info = `Query: ${dns['dns.qry.name'] || 'unknown'}`;
  } else if (protos.includes('icmp')) {
    const ICMP_TYPES = {'0':'Echo Reply','8':'Echo Request','3':'Unreachable','11':'Time Exceeded'};
    protocol = 'ICMP'; info = ICMP_TYPES[icmp['icmp.type']] || `ICMP type ${icmp['icmp.type'] || '?'}`;
  } else if (protos.includes('icmpv6')) {
    const V6_TYPES = {'1':'Unreachable','2':'Too Big','3':'Time Exceeded','128':'Echo Request','129':'Echo Reply','133':'Router Solicitation','134':'Router Advertisement','135':'Neighbor Solicitation','136':'Neighbor Advertisement'};
    protocol = 'ICMP'; info = `ICMPv6 ${V6_TYPES[icmpv6['icmpv6.type']] || `type ${icmpv6['icmpv6.type'] || '?'}`}`;
  } else if (protos.includes('arp')) {
    protocol = 'ARP'; info = `Who has ${arp['arp.dst.proto_ipv4']||'?'}? Tell ${arp['arp.src.proto_ipv4']||'?'}`;
  } else if (protos.includes('tcp')) {
    protocol = 'TCP';
    const ft = tcp['tcp.flags_tree'] || {};
    const f = [ft['tcp.flags.syn']==='1'&&'SYN', ft['tcp.flags.ack']==='1'&&'ACK', ft['tcp.flags.fin']==='1'&&'FIN', ft['tcp.flags.reset']==='1'&&'RST', ft['tcp.flags.push']==='1'&&'PSH'].filter(Boolean).join(',') || 'DATA';
    info = `[${f}] Seq=${tcp['tcp.seq']||'?'} Ack=${tcp['tcp.ack']||'?'}`;
  } else if (protos.includes('udp')) {
    protocol = 'UDP'; info = `${srcPort} → ${dstPort} len=${udp['udp.length']||'?'}`;
  } else {
    protocol = protos[protos.length-1]?.toUpperCase() || 'UNKNOWN';
    info = protoStr;
  }

  const epoch = frame['frame.time_epoch'] || '';
  const timestamp = epoch ? (() => {
    const ms = parseFloat(epoch);
    const d = new Date(ms * 1000);
    return d.toLocaleTimeString('en-US', {hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false})
      + '.' + String(Math.round((ms % 1) * 1000)).padStart(3, '0');
  })() : new Date().toLocaleTimeString('en-US', { hour12: false });

  const threatLevel = detectThreatLevel(srcIP, dstPort, protocol, length, protos);

  return {
    id: String(packetIdCounter++),
    timestamp,
    source:      srcPort ? `${srcIP}:${srcPort}` : (srcIP || '?'),
    destination: dstPort ? `${dstIP}:${dstPort}` : (dstIP || '?'),
    protocol, length, info, threatLevel,
    tshark: {
      eth:  { src: eth['eth.src']||'', dst: eth['eth.dst']||'' },
      ip:   { src: srcIP, dst: dstIP,
              ttl:      ip['ip.ttl']      || ipv6['ipv6.hlim'] || '',
              proto:    ip['ip.proto']    || ipv6['ipv6.nxt']  || '',
              id:       ip['ip.id']       || '',
              len:      ip['ip.len']      || ipv6['ipv6.plen'] || '',
              checksum: ip['ip.checksum'] || '',
              version:  isIPv6 ? '6' : (ip['ip.version'] || '4') },
      tcp:  tcp['tcp.srcport'] ? { srcPort, dstPort, seq: tcp['tcp.seq']||'0', ack: tcp['tcp.ack']||'0', flags: tcp['tcp.flags']||'0x000', window: tcp['tcp.window_size']||'0', len: tcp['tcp.len']||'0' } : null,
      udp:  udp['udp.srcport'] ? { srcPort, dstPort, len: udp['udp.length']||'0', checksum: udp['udp.checksum']||'' } : null,
      dns:  dns['dns.qry.name'] ? { query: dns['dns.qry.name'] } : null,
      http: http['http.request.method'] ? { method: http['http.request.method'], host: http['http.host']||'', uri: http['http.request.uri']||'' } : null,
      protocols: protoStr,
    },
  };
}

// ─── Mock Mode ────────────────────────────────────────────────────────────────
const SRCS     = ['192.168.1.100','10.0.0.50','172.16.0.23','192.168.1.45','10.0.1.200','203.45.67.89','192.168.0.254'];
const DSTS     = ['93.184.216.34','151.101.1.140','8.8.8.8','1.1.1.1','104.26.12.141','142.250.80.46','13.35.67.89'];
const DOMAINS  = ['google.com','github.com','cloudflare.com','api.example.com','cdn.jsdelivr.net','fonts.googleapis.com','malware.evil.ru'];
const THREATS  = ['safe','safe','safe','safe','low','low','medium','high','critical'];

const rnd  = (n) => Math.floor(Math.random() * n);
const pick = (a) => a[rnd(a.length)];
const hex  = (n=2) => rnd(16**n).toString(16).padStart(n,'0');
const mac  = () => Array.from({length:6},()=>hex()).join(':');
const port = () => rnd(60000) + 1024;

function generateMockPacket() {
  const proto   = pick(['TCP','UDP','HTTP','HTTPS','DNS','ICMP','ARP','TCP','TCP','HTTPS','DNS','HTTP','HTTPS']);
  const srcIP   = pick(SRCS);
  const dstIP   = pick(DSTS);
  const srcPort = port();
  const threat  = pick(THREATS);
  const baseEth = { src: mac(), dst: mac() };
  const baseIP  = (p='6') => ({ src: srcIP, dst: dstIP, ttl: String(pick([64,128,255])), proto: p, id: `0x${hex(4)}`, len: '0', checksum: `0x${hex(4)}`, version: '4' });

  let dstPort=0, info='', tshark=null;

  switch (proto) {
    case 'HTTP': {
      dstPort = 80;
      const m = pick(['GET','POST','PUT','DELETE']);
      const h = pick(['example.com','api.service.io','admin.internal.net','data.corp.local']);
      const u = pick(['/api/users','/login','/admin','/data/export','/health']);
      info = `${m} ${h}${u}`;
      const ip = baseIP(); ip.len = '400';
      tshark = { eth: baseEth, ip, tcp: { srcPort: String(srcPort), dstPort:'80', seq: String(rnd(1e9)), ack: String(rnd(1e9)), flags:'0x018', window:'65535', len:'360' }, udp:null, dns:null, http:{method:m,host:h,uri:u}, protocols:'eth:ethertype:ip:tcp:http' };
      break;
    }
    case 'HTTPS': {
      dstPort = 443;
      info = pick(['TLS 1.3 Application Data','TLS Client Hello','TLS Server Hello','TLS Certificate']);
      const ip = baseIP(); ip.len = '600';
      tshark = { eth: baseEth, ip, tcp: { srcPort: String(srcPort), dstPort:'443', seq: String(rnd(1e9)), ack: String(rnd(1e9)), flags:'0x018', window:'65535', len:'560' }, udp:null, dns:null, http:null, protocols:'eth:ethertype:ip:tcp:tls' };
      break;
    }
    case 'DNS': {
      dstPort = 53;
      const domain = pick(DOMAINS);
      info = `Query: ${domain}`;
      const ip = baseIP('17'); ip.dst = '8.8.8.8'; ip.len = '60';
      tshark = { eth: baseEth, ip, tcp:null, udp:{ srcPort:String(srcPort), dstPort:'53', len:'40', checksum:`0x${hex(4)}` }, dns:{ query:domain }, http:null, protocols:'eth:ethertype:ip:udp:dns' };
      break;
    }
    case 'ICMP': {
      dstPort = 0;
      info = pick(['Echo Request (ping)','Echo Reply','Destination Unreachable','Time Exceeded']);
      const ip = baseIP('1'); ip.len = '84';
      tshark = { eth: baseEth, ip, tcp:null, udp:null, dns:null, http:null, protocols:'eth:ethertype:ip:icmp' };
      break;
    }
    case 'ARP': {
      dstPort = 0;
      info = `Who has ${dstIP}? Tell ${srcIP}`;
      tshark = { eth: { src: mac(), dst:'ff:ff:ff:ff:ff:ff' }, ip:{ src:srcIP, dst:dstIP, ttl:'', proto:'', id:'', len:'28', checksum:'', version:'' }, tcp:null, udp:null, dns:null, http:null, protocols:'eth:ethertype:arp' };
      break;
    }
    default: { // TCP
      dstPort = port();
      const flags = pick(['SYN','SYN,ACK','ACK','FIN,ACK','RST','PSH,ACK']);
      info = `[${flags}] Seq=${rnd(1e9)} Ack=${rnd(1e9)}`;
      const ip = baseIP(); ip.len = '60';
      tshark = { eth: baseEth, ip, tcp:{ srcPort:String(srcPort), dstPort:String(dstPort), seq:String(rnd(1e9)), ack:String(rnd(1e9)), flags:'0x002', window:'64240', len:'0' }, udp:null, dns:null, http:null, protocols:'eth:ethertype:ip:tcp' };
    }
  }

  const length = rnd(1400) + 60;
  if (tshark?.ip) tshark.ip.len = String(length);

  return {
    id: String(packetIdCounter++),
    timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
    source:      dstPort > 0 ? `${srcIP}:${srcPort}` : srcIP,
    destination: dstPort > 0 ? `${dstIP}:${dstPort}` : dstIP,
    protocol: proto, length, info, threatLevel: threat, tshark,
  };
}

// ─── Broadcast ────────────────────────────────────────────────────────────────
function broadcast(msg) {
  const str = JSON.stringify(msg);
  for (const client of clients) {
    if (client.readyState === 1) client.send(str);
  }
}

// ─── tshark Process ──────────────────────────────────────────────────────────
// macOS does not support "any"; use pktap,all then fall back to named interfaces.
const MACOS_INTERFACES = ['pktap,all', 'en0', 'en1', 'en2', 'lo0'];

// Called by processStreamChunk the first time a real packet is successfully parsed.
let liveConfirmed = false;
function onFirstRealPacket(iface) {
  if (liveConfirmed) return;
  liveConfirmed = true;
  if (mockInterval) { clearInterval(mockInterval); mockInterval = null; }
  console.log(`[tshark] ✓ Live capture confirmed on: ${iface}`);
  broadcast({ type: 'status', data: {
    mode: 'tshark',
    message: `Live capture via tshark (${iface})`,
  }});
}

function startTshark(tsharkPath) {
  function tryInterface(ifaces) {
    if (!ifaces.length) {
      console.log('[tshark] All interfaces failed — run with sudo for capture permission');
      console.log('[tshark]   sudo node server.js');
      startMockMode();
      return;
    }

    const iface = ifaces[0];
    console.log(`[tshark] Trying interface: ${iface}`);

    const proc = spawn(tsharkPath, ['-i', iface, '-T', 'json', '-l'],
      { stdio: ['ignore', 'pipe', 'pipe'] });

    proc.stdout.on('data', (chunk) => {
      // Set process reference immediately so the exit handler knows we're running
      tsharkProcess = proc;
      processStreamChunk(chunk.toString(), iface);
    });

    proc.stderr.on('data', (d) => {
      const msg = d.toString().trim();
      if (msg) console.log(`[tshark] ${msg}`);
    });

    proc.on('error', (err) => {
      console.log(`[tshark] error on ${iface}: ${err.message}`);
      if (!liveConfirmed) { tsharkProcess = null; tryInterface(ifaces.slice(1)); }
    });

    proc.on('exit', (code) => {
      if (!liveConfirmed) {
        console.log(`[tshark] exited (code ${code}) on ${iface} — no packets captured`);
        tsharkProcess = null;
        tryInterface(ifaces.slice(1));
      }
    });
  }

  tryInterface(MACOS_INTERFACES);
}

// ─── Mock Mode ────────────────────────────────────────────────────────────────
const MOCK_ALERTS = [
  { severity:'critical', title:'SQL Injection Attempt',  rule:'RULE:SQLI_DETECT',   desc: (ip) => `Malicious SQL payload in HTTP POST from ${ip}` },
  { severity:'warning',  title:'Port Scan Detected',     rule:'RULE:PORT_SCAN',      desc: (ip) => `${ip} probing multiple ports in rapid succession` },
  { severity:'error',    title:'Flood Attack Detected',  rule:'RULE:FLOOD_DETECT',   desc: (ip) => `High-volume traffic from ${ip} — ${rnd(200)+100} pkt/s` },
  { severity:'warning',  title:'Suspicious DNS Query',   rule:'RULE:DNS_BLACKLIST',  desc: (_)  => `DNS query to known malware C2: malware.evil.ru` },
  { severity:'critical', title:'Reverse Shell Detected', rule:'RULE:REVERSE_SHELL',  desc: (ip) => `Outbound connection to port 4444 from ${ip}` },
];

function startMockMode() {
  if (mockInterval) return;
  console.log('Running in demo/mock mode — install Wireshark for live capture');

  for (let i = 0; i < 20; i++) {
    setTimeout(() => broadcast({ type:'packet', data: generateMockPacket() }), i * 80);
  }

  mockInterval = setInterval(() => {
    const n = rnd(4) + 1;
    for (let i = 0; i < n; i++) {
      const p = generateMockPacket();
      broadcast({ type:'packet', data: p });

      if ((p.threatLevel === 'critical' || p.threatLevel === 'high') && Math.random() < 0.2) {
        const a = pick(MOCK_ALERTS);
        const srcIP = p.source.split(':')[0];
        broadcast({ type:'alert', data: {
          id: `alert-${Date.now()}-${hex(4)}`,
          timestamp: new Date().toLocaleTimeString('en-US', { hour12:false }),
          severity: a.severity,
          title: a.title,
          description: a.desc(srcIP),
          source: srcIP,
          rule: a.rule,
        }});
      }
    }
  }, 700);
}

// ─── WebSocket Server ─────────────────────────────────────────────────────────
wss.on('connection', (ws) => {
  clients.add(ws);
  // Reflect current actual capture state (not just whether tshark was found)
  const isLive = tsharkProcess !== null && mockInterval === null;
  ws.send(JSON.stringify({
    type: 'status',
    data: {
      mode: isLive ? 'tshark' : 'mock',
      message: isLive
        ? 'Live capture via Wireshark/tshark'
        : 'Demo mode — run `sudo node server.js` for live capture',
    }
  }));
  ws.on('close', () => clients.delete(ws));
  ws.on('error', () => clients.delete(ws));
});

// ─── Startup ──────────────────────────────────────────────────────────────────
server.listen(PORT, () => {
  console.log(`\n╔═════════════════════════════════════════╗`);
  console.log(`║   PacketLens  ·  Wireshark IDS Engine   ║`);
  console.log(`║   WebSocket backend  →  :${PORT}            ║`);
  console.log(`╚═════════════════════════════════════════╝\n`);

  const tsharkPath = findTshark();
  if (tsharkPath) {
    console.log(`tshark found: ${tsharkPath}`);
    try { startTshark(tsharkPath); }
    catch { startMockMode(); }
  } else {
    console.log('tshark not found — running in demo mode');
    console.log('Install Wireshark (https://wireshark.org) for live capture\n');
    startMockMode();
  }
});
