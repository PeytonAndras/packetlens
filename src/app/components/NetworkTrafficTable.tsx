// NetworkTrafficTable — HD dark packet capture table (Wireshark-style)
export interface TsharkDetails {
  eth?:  { src: string; dst: string };
  ip?:   { src: string; dst: string; ttl: string; proto: string; id: string; len: string; checksum: string; version: string };
  tcp?:  { srcPort: string; dstPort: string; seq: string; ack: string; flags: string; window: string; len: string } | null;
  udp?:  { srcPort: string; dstPort: string; len: string; checksum: string } | null;
  dns?:  { query: string } | null;
  http?: { method: string; host: string; uri: string } | null;
  protocols?: string;
}

export interface NetworkPacket {
  id: string;
  timestamp: string;
  source: string;
  destination: string;
  protocol: string;
  length: number;
  info: string;
  threatLevel: "safe" | "low" | "medium" | "high" | "critical";
  tshark?: TsharkDetails;
}

interface Props {
  packets: NetworkPacket[];
  onPacketSelect: (p: NetworkPacket) => void;
  selectedPacketId?: string;
}

const THREAT_ROW: Record<string, string> = {
  safe:     "transparent",
  low:      "rgba(245,158,11,0.03)",
  medium:   "rgba(249,115,22,0.05)",
  high:     "rgba(239,68,68,0.07)",
  critical: "rgba(255,23,68,0.09)",
};

const THREAT_INDICATOR: Record<string, string> = {
  safe:     "#10b981",
  low:      "#f59e0b",
  medium:   "#f97316",
  high:     "#ef4444",
  critical: "#ff1744",
};

function ProtoBadge({ proto }: { proto: string }) {
  const known = ["TCP","UDP","HTTP","HTTPS","DNS","ICMP","ARP","QUIC"];
  // Map QUIC to its own CSS class, everything else to OTHER
  const cls = `hd-badge proto-${known.includes(proto) ? proto : "OTHER"}`;
  return <span className={cls}>{proto}</span>;
}

function ThreatBadge({ level }: { level: string }) {
  return <span className={`hd-badge threat-${level}`}>{level}</span>;
}

export function NetworkTrafficTable({ packets, onPacketSelect, selectedPacketId }: Props) {
  return (
    <div className="hd-panel" style={{ flex: 1, borderRadius: 0, border: "none" }}>
      {/* Column headers */}
      <div className="hd-panel-header" style={{
        display: "grid",
        gridTemplateColumns: "38px 100px 1fr 1fr 72px 62px 80px",
        gap: 0, padding: "7px 14px",
      }}>
        <span>#</span>
        <span>Time</span>
        <span>Source</span>
        <span>Destination</span>
        <span>Protocol</span>
        <span style={{ textAlign: "right" }}>Length</span>
        <span>Threat</span>
      </div>

      {/* Packet rows */}
      <div style={{ flex: 1, overflowY: "auto" }}>
        {packets.length === 0 ? (
          <div style={{
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            height: 200, color: "var(--text-muted)", gap: 10,
          }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" opacity={0.3}>
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            <span style={{ fontSize: 12, fontFamily: "var(--font-mono)" }}>
              Waiting for packets…
            </span>
          </div>
        ) : (
          packets.map((p, idx) => (
            <div
              key={p.id}
              onClick={() => onPacketSelect(p)}
              className={`hd-row${selectedPacketId === p.id ? " selected" : ""}${p.threatLevel === "critical" ? " crit-flash" : ""}`}
              style={{
                gridTemplateColumns: "38px 100px 1fr 1fr 72px 62px 80px",
                background: selectedPacketId === p.id ? undefined : THREAT_ROW[p.threatLevel],
                position: "relative",
              }}
            >
              {/* Threat indicator left bar */}
              {p.threatLevel !== "safe" && selectedPacketId !== p.id && (
                <div style={{
                  position: "absolute", left: 0, top: 0, bottom: 0, width: 2,
                  background: THREAT_INDICATOR[p.threatLevel],
                }} />
              )}

              {/* # */}
              <span style={{ color: "var(--text-muted)", fontSize: 10.5, paddingTop: 1 }}>
                {idx + 1}
              </span>

              {/* Time */}
              <span style={{ color: "var(--text-2)", fontSize: 11 }}>{p.timestamp}</span>

              {/* Source */}
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                color: "var(--text)", paddingRight: 12 }}>
                {p.source}
              </span>

              {/* Destination */}
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
                color: "var(--text-2)", paddingRight: 12 }}>
                {p.destination}
              </span>

              {/* Protocol */}
              <span><ProtoBadge proto={p.protocol} /></span>

              {/* Length */}
              <span style={{ textAlign: "right", color: "var(--text-muted)", fontSize: 11 }}>
                {p.length}B
              </span>

              {/* Threat */}
              <span><ThreatBadge level={p.threatLevel} /></span>
            </div>
          ))
        )}
      </div>

      {/* Footer count */}
      <div style={{
        padding: "5px 14px", flexShrink: 0,
        borderTop: "1px solid var(--border)",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "var(--surface)",
      }}>
        <span style={{ fontSize: 10.5, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
          {packets.length.toLocaleString()} packet{packets.length !== 1 ? "s" : ""} displayed
        </span>
        <span style={{ fontSize: 10.5, color: "var(--text-muted)" }}>
          Click a row to inspect
        </span>
      </div>
    </div>
  );
}
