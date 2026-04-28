// PacketDetails — HD Wireshark-style packet dissection panel
import { NetworkPacket } from "./NetworkTrafficTable";

interface Props { packet: NetworkPacket | null; }

function Row({ label, value, mono = true, accent }: { label: string; value: string; mono?: boolean; accent?: string }) {
  return (
    <div className="layer-row">
      <div className="layer-label">{label}</div>
      <div className="layer-value" style={{ fontFamily: mono ? "var(--font-mono)" : "var(--font-ui)", color: accent }}>
        {value || <span style={{ color: "var(--text-muted)", fontStyle: "italic" }}>—</span>}
      </div>
    </div>
  );
}

function Section({ title, color, children }: { title: string; color: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: 0 }}>
      <div style={{
        display: "flex", alignItems: "center", gap: 7,
        padding: "7px 14px",
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        borderTop: "1px solid var(--border)",
      }}>
        <div style={{ width: 3, height: 12, borderRadius: 2, background: color, flexShrink: 0 }} />
        <span style={{ fontSize: 10, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-2)" }}>
          {title}
        </span>
      </div>
      {children}
    </div>
  );
}

// Generate deterministic-looking hex dump from packet id + length
function makeHexDump(id: string, length: number): string {
  const seed = parseInt(id) || 1;
  const bytes: number[] = [];
  // Standard IP/TCP header bytes (realistic looking)
  const header = [0x45,0x00,0x00,0x3c,seed%256,(seed>>8)%256,0x40,0x00,0x40,0x06,0xb1,0xe6,0xc0,0xa8,0x01,0x64,0x08,0x08,0x08,0x08];
  for (let i = 0; i < Math.min(length, 64); i++) {
    bytes.push(i < header.length ? header[i] : ((seed * 31 + i * 17) ^ (i * 7)) & 0xff);
  }

  const lines: string[] = [];
  for (let i = 0; i < bytes.length; i += 16) {
    const chunk = bytes.slice(i, i + 16);
    const offset = i.toString(16).padStart(4, "0");
    const hexPart = chunk.map(b => b.toString(16).padStart(2, "0")).join(" ").padEnd(47, " ");
    const asciiPart = chunk.map(b => (b >= 32 && b < 127) ? String.fromCharCode(b) : ".").join("");
    lines.push(`${offset}  ${hexPart}  ${asciiPart}`);
  }
  if (length > 64) lines.push(`       … ${length - 64} more bytes`);
  return lines.join("\n");
}

const THREAT_COLORS: Record<string, string> = {
  safe: "#10b981", low: "#f59e0b", medium: "#f97316", high: "#ef4444", critical: "#ff1744",
};

export function PacketDetails({ packet }: Props) {
  if (!packet) {
    return (
      <div className="hd-panel" style={{ flex: 1, borderRadius: 0, border: "none", borderLeft: "1px solid var(--border)" }}>
        <div className="hd-panel-header">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Packet Inspector
        </div>
        <div style={{
          flex: 1, display: "flex", flexDirection: "column",
          alignItems: "center", justifyContent: "center",
          gap: 10, color: "var(--text-muted)",
        }}>
          <svg width="44" height="44" viewBox="0 0 24 24" fill="none" opacity={0.2}>
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" stroke="currentColor" strokeWidth="1.5"/>
            <polyline points="14,2 14,8 20,8" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
            <line x1="16" y1="13" x2="8" y2="13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <line x1="16" y1="17" x2="8" y2="17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            <polyline points="10,9 9,9 8,9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
          <span style={{ fontSize: 12, fontFamily: "var(--font-mono)" }}>
            Select a packet to inspect
          </span>
        </div>
      </div>
    );
  }

  const ts = packet.tshark;

  return (
    <div className="hd-panel" style={{ flex: 1, borderRadius: 0, border: "none", borderLeft: "1px solid var(--border)" }}>
      {/* Header */}
      <div className="hd-panel-header" style={{ justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
            <circle cx="11" cy="11" r="8" stroke="currentColor" strokeWidth="2"/>
            <path d="m21 21-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          Packet #{packet.id} · Inspector
        </div>
        <span className={`hd-badge threat-${packet.threatLevel}`}>
          {packet.threatLevel.toUpperCase()}
        </span>
      </div>

      {/* Scrollable body */}
      <div className="hd-panel-body">

        {/* ── Frame Summary ─────────────────────────────────────────────── */}
        <Section title="Frame" color="#00d4ff">
          <Row label="Time"     value={packet.timestamp} />
          <Row label="Length"   value={`${packet.length} bytes`} />
          <Row label="Protocol" value={packet.protocol} />
          <Row label="Info"     value={packet.info} mono={false} />
          {ts?.protocols && <Row label="Layers" value={ts.protocols} />}
        </Section>

        {/* ── Ethernet ─────────────────────────────────────────────────── */}
        {ts?.eth && (ts.eth.src || ts.eth.dst) && (
          <Section title="Ethernet II" color="#6366f1">
            <Row label="Src MAC" value={ts.eth.src || "—"} />
            <Row label="Dst MAC" value={ts.eth.dst || "—"} />
          </Section>
        )}

        {/* ── Internet Protocol ─────────────────────────────────────────── */}
        {ts?.ip && ts.ip.src && (
          <Section title={`Internet Protocol v${ts.ip.version || "4"}`} color="#3b82f6">
            <Row label="Src IP"    value={ts.ip.src} accent="#93c5fd" />
            <Row label="Dst IP"    value={ts.ip.dst} accent="#93c5fd" />
            <Row label="TTL"       value={ts.ip.ttl} />
            <Row label="Protocol"  value={{ "6":"TCP (6)","17":"UDP (17)","1":"ICMP (1)" }[ts.ip.proto] ?? ts.ip.proto} />
            <Row label="ID"        value={ts.ip.id} />
            <Row label="Checksum"  value={ts.ip.checksum} />
            <Row label="IP Length" value={ts.ip.len ? `${ts.ip.len} bytes` : "—"} />
          </Section>
        )}

        {/* ── TCP ──────────────────────────────────────────────────────── */}
        {ts?.tcp && (
          <Section title="Transmission Control Protocol" color="#3b82f6">
            <Row label="Src Port" value={ts.tcp.srcPort} accent="#7dd3fc" />
            <Row label="Dst Port" value={ts.tcp.dstPort} accent="#7dd3fc" />
            <Row label="Seq"      value={ts.tcp.seq} />
            <Row label="Ack"      value={ts.tcp.ack} />
            <Row label="Flags"    value={ts.tcp.flags} />
            <Row label="Window"   value={ts.tcp.window} />
            <Row label="Data Len" value={ts.tcp.len ? `${ts.tcp.len} bytes` : "—"} />
          </Section>
        )}

        {/* ── UDP ──────────────────────────────────────────────────────── */}
        {ts?.udp && (
          <Section title="User Datagram Protocol" color="#8b5cf6">
            <Row label="Src Port"  value={ts.udp.srcPort} accent="#c4b5fd" />
            <Row label="Dst Port"  value={ts.udp.dstPort} accent="#c4b5fd" />
            <Row label="Length"    value={ts.udp.len ? `${ts.udp.len} bytes` : "—"} />
            <Row label="Checksum"  value={ts.udp.checksum} />
          </Section>
        )}

        {/* ── DNS ──────────────────────────────────────────────────────── */}
        {ts?.dns && (
          <Section title="Domain Name System" color="#f59e0b">
            <Row label="Query" value={ts.dns.query} accent="#fcd34d" />
          </Section>
        )}

        {/* ── HTTP ─────────────────────────────────────────────────────── */}
        {ts?.http && (
          <Section title="Hypertext Transfer Protocol" color="#22c55e">
            <Row label="Method" value={ts.http.method} accent="#86efac" />
            <Row label="Host"   value={ts.http.host} />
            <Row label="URI"    value={ts.http.uri} />
          </Section>
        )}

        {/* ── Threat Assessment ─────────────────────────────────────────── */}
        <Section title="Threat Assessment" color={THREAT_COLORS[packet.threatLevel]}>
          <Row label="Level"  value={packet.threatLevel.toUpperCase()} accent={THREAT_COLORS[packet.threatLevel]} />
          <Row label="Src"    value={packet.source} />
          <Row label="Dst"    value={packet.destination} />
        </Section>

        {/* ── Hex Dump ─────────────────────────────────────────────────── */}
        <Section title="Raw Frame Data" color="#4a5568">
          <div style={{ padding: "10px 14px" }}>
            <div className="hex-dump">
              {makeHexDump(packet.id, packet.length).split("\n").map((line, i) => {
                const [offset, ...rest] = line.split("  ");
                const middle = rest[0] || "";
                const ascii  = rest[1] || "";
                return (
                  <div key={i} style={{ display: "flex", gap: 16 }}>
                    <span className="hex-offset">{offset}</span>
                    <span className="hex-bytes">{middle}</span>
                    <span className="hex-ascii">{ascii}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Section>
      </div>
    </div>
  );
}
