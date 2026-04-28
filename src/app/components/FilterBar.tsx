// FilterBar — HD dark filter controls for packet capture
interface Props {
  searchTerm: string;
  onSearchChange: (v: string) => void;
  protocolFilter: string;
  onProtocolFilterChange: (v: string) => void;
  threatFilter: string;
  onThreatFilterChange: (v: string) => void;
  onClearFilters: () => void;
  isCapturing: boolean;
  packetCount?: number;
}

const PROTOCOLS = ["all","TCP","UDP","HTTP","HTTPS","DNS","ICMP","ARP"];
const THREATS   = ["all","safe","low","medium","high","critical"];

export function FilterBar({
  searchTerm, onSearchChange,
  protocolFilter, onProtocolFilterChange,
  threatFilter, onThreatFilterChange,
  onClearFilters, isCapturing, packetCount,
}: Props) {
  const hasFilters = searchTerm || protocolFilter !== "all" || threatFilter !== "all";

  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 8,
      padding: "7px 14px", flexShrink: 0,
      background: "var(--surface)", borderBottom: "1px solid var(--border)",
    }}>
      {/* Search */}
      <div style={{ position: "relative", flex: 1, maxWidth: 300 }}>
        <svg
          style={{ position: "absolute", left: 9, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
          width="13" height="13" viewBox="0 0 24 24" fill="none"
        >
          <circle cx="11" cy="11" r="8" stroke="#4a5568" strokeWidth="2"/>
          <path d="m21 21-4.35-4.35" stroke="#4a5568" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <input
          className="hd-input"
          style={{ width: "100%", paddingLeft: 28 }}
          placeholder="Search IPs, protocols, info…"
          value={searchTerm}
          onChange={e => onSearchChange(e.target.value)}
        />
      </div>

      {/* Protocol select */}
      <div style={{ position: "relative" }}>
        <select
          className="hd-select"
          value={protocolFilter}
          onChange={e => onProtocolFilterChange(e.target.value)}
        >
          {PROTOCOLS.map(p => (
            <option key={p} value={p}>{p === "all" ? "All Protocols" : p}</option>
          ))}
        </select>
      </div>

      {/* Threat select */}
      <div style={{ position: "relative" }}>
        <select
          className="hd-select"
          value={threatFilter}
          onChange={e => onThreatFilterChange(e.target.value)}
        >
          {THREATS.map(t => (
            <option key={t} value={t}>{t === "all" ? "All Threats" : t.charAt(0).toUpperCase() + t.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* Clear */}
      {hasFilters && (
        <button className="hd-btn danger" onClick={onClearFilters} style={{ fontSize: 11 }}>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
            <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          Clear
        </button>
      )}

      {/* Result count */}
      <span style={{
        marginLeft: "auto", fontSize: 11,
        color: "var(--text-muted)", fontFamily: "var(--font-mono)",
        whiteSpace: "nowrap",
      }}>
        {hasFilters && packetCount !== undefined
          ? `${packetCount.toLocaleString()} match${packetCount !== 1 ? "es" : ""}`
          : ""}
      </span>

      {/* Capture status pill */}
      <div style={{
        display: "flex", alignItems: "center", gap: 6,
        padding: "4px 10px", borderRadius: 4,
        background: isCapturing ? "rgba(16,185,129,0.08)" : "rgba(74,85,104,0.15)",
        border: `1px solid ${isCapturing ? "rgba(16,185,129,0.25)" : "rgba(74,85,104,0.3)"}`,
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: "50%",
          background: isCapturing ? "#10b981" : "#4a5568",
          ...(isCapturing ? { animation: "pulse-live 2s ease-in-out infinite" } : {}),
        }} />
        <span style={{
          fontSize: 10, fontWeight: 700, letterSpacing: "0.06em",
          color: isCapturing ? "#10b981" : "#4a5568",
          fontFamily: "var(--font-mono)",
        }}>
          {isCapturing ? "CAPTURING" : "STOPPED"}
        </span>
      </div>
    </div>
  );
}
