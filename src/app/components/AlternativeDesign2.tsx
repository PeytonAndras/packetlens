// ALTERNATIVE DESIGN #2: "Terminal/Command-Line" Interface
// This design mimics traditional network tools like Wireshark's CLI
// Rejected because: Too technical, defeats the "friendly UI" goal

export function AlternativeDesign2() {
  return (
    <div className="min-h-screen wireframe-text" style={{ 
      background: '#0a0a0a',
      padding: '20px',
      fontFamily: "'Courier New', monospace",
      color: '#00ff00'
    }}>
      {/* Rejected Design Label */}
      <div style={{
        position: 'fixed',
        top: '10px',
        right: '10px',
        background: '#ffaaaa',
        border: '3px solid #000',
        padding: '12px',
        transform: 'rotate(5deg)',
        zIndex: 1000,
        boxShadow: '3px 3px 8px rgba(0,0,0,0.2)',
        fontFamily: "'Permanent Marker', cursive",
        fontSize: '14px',
        color: '#000'
      }}>
        ❌ REJECTED<br/>
        <span style={{ fontSize: '10px', fontFamily: "'Indie Flower', cursive" }}>
          Alt Design #2
        </span>
      </div>

      {/* Terminal-style header */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '20px', color: '#00ff00' }}>
          ╔════════════════════════════════════════════════════════════╗
        </div>
        <div style={{ fontSize: '20px' }}>
          ║  PACKETLENS v1.0 - Network Intrusion Detection            ║
        </div>
        <div style={{ fontSize: '20px' }}>
          ╚════════════════════════════════════════════════════════════╝
        </div>
      </div>

      {/* Command prompt style */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ color: '#00ff00' }}>$ packetlens --capture --interface eth0</div>
        <div style={{ color: '#00aa00', fontSize: '12px' }}>
          [INFO] Capture started on interface eth0<br/>
          [INFO] Monitoring 192.168.1.0/24 network<br/>
          [WARN] 3 security alerts detected
        </div>
      </div>

      {/* Terminal output */}
      <div style={{ 
        background: '#000', 
        border: '2px solid #00ff00',
        padding: '12px',
        fontSize: '11px',
        marginBottom: '20px',
        height: '300px',
        overflowY: 'auto'
      }}>
        <div>[12:45:32] PACKET #001: TCP 192.168.1.100:5432 → 93.184.216.34:443 [SYN] len=64</div>
        <div>[12:45:33] PACKET #002: UDP 10.0.0.50:1234 → 8.8.8.8:53 [DNS QUERY] len=128</div>
        <div style={{ color: '#ff0000' }}>[12:45:34] ALERT: Port scan detected from 203.45.67.89 [CRITICAL]</div>
        <div>[12:45:35] PACKET #003: HTTPS 192.168.1.45:8080 → 151.101.1.140:443 [ACK] len=512</div>
        <div>[12:45:36] PACKET #004: TCP 172.16.0.23:2341 → 192.168.1.1:80 [PSH,ACK] len=256</div>
        <div>[12:45:37] PACKET #005: ICMP 10.0.1.200 → 8.8.8.8 [ECHO REQUEST] len=92</div>
        <div style={{ color: '#ff0000' }}>[12:45:38] ALERT: Suspicious SQL injection pattern [HIGH]</div>
        <div>[12:45:39] PACKET #006: TCP 192.168.1.100:5433 → 93.184.216.34:443 [ACK] len=1400</div>
        <div>[12:45:40] PACKET #007: DNS 10.0.0.50:1235 → 1.1.1.1:53 [QUERY] len=64</div>
      </div>

      {/* Command options */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ color: '#00ff00', marginBottom: '8px' }}>
          $ packetlens --help
        </div>
        <div style={{ fontSize: '11px', color: '#00aa00' }}>
          Available commands:<br/>
          &nbsp;&nbsp;--capture          Start packet capture<br/>
          &nbsp;&nbsp;--filter [rule]    Apply filter rules<br/>
          &nbsp;&nbsp;--analyze          Run threat analysis<br/>
          &nbsp;&nbsp;--export [file]    Export to file<br/>
          &nbsp;&nbsp;--stats            Show statistics
        </div>
      </div>

      {/* Annotation explaining why rejected */}
      <div style={{ 
        background: '#ffffcc', 
        border: '3px solid #000',
        padding: '16px',
        color: '#000',
        marginTop: '40px'
      }}>
        <div style={{ fontFamily: "'Permanent Marker', cursive", marginBottom: '8px', fontSize: '16px' }}>
          Why Rejected:
        </div>
        <div style={{ fontSize: '12px', fontFamily: "'Indie Flower', cursive" }}>
          • Completely defeats the "friendly & welcoming" goal<br/>
          • Requires command-line knowledge - intimidating for beginners<br/>
          • Text-only interface lacks visual hierarchy<br/>
          • No clear way to interact with packets (clicking, selecting)<br/>
          • Green-on-black terminal aesthetic is outdated and uninviting<br/>
          • Would just recreate existing tools like tcpdump/Wireshark CLI
        </div>
      </div>
    </div>
  );
}
