import { useState, useEffect, useRef, useCallback } from "react";
import { NetworkTrafficTable, NetworkPacket } from "./NetworkTrafficTable";
import { StatsDashboard } from "./StatsDashboard";
import { AlertsPanel, SecurityAlert } from "./AlertsPanel";
import { PacketDetails } from "./PacketDetails";
import { FilterBar } from "./FilterBar";
import { DesignDocumentation } from "./DesignDocumentation";
import { DesignLearnings } from "./DesignLearnings";
import { DesignNavigation } from "./DesignNavigation";
import { AlternativeDesign1 } from "./AlternativeDesign1";
import { AlternativeDesign2 } from "./AlternativeDesign2";
import { AlternativeDesign3 } from "./AlternativeDesign3";

const WS_URL = "ws://localhost:3001";
const MAX_PACKETS = 2000;

// ─── Status Dot ───────────────────────────────────────────────────────────────
function StatusDot({ mode }: { mode: string }) {
  const cls = mode === "tshark" ? "live" : mode === "mock" ? "demo" : "off";
  const label = mode === "tshark" ? "LIVE" : mode === "mock" ? "DEMO" : "OFFLINE";
  const color = mode === "tshark" ? "#10b981" : mode === "mock" ? "#f59e0b" : "#4a5568";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      <div className={`live-dot ${cls}`} />
      <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.07em", color, fontFamily: "var(--font-mono)" }}>
        {label}
      </span>
    </div>
  );
}

// ─── Stat Pill ─────────────────────────────────────────────────────────────────
function StatPill({ value, label, color }: { value: string | number; label: string; color?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 5 }}>
      <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 13, color: color ?? "var(--text)" }}>
        {typeof value === "number" ? value.toLocaleString() : value}
      </span>
      <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{label}</span>
    </div>
  );
}

// ─── FinalDesign Component ─────────────────────────────────────────────────────
function FinalDesign() {
  const [packets, setPackets]             = useState<NetworkPacket[]>([]);
  const [alerts, setAlerts]               = useState<SecurityAlert[]>([]);
  const [selectedPacket, setSelectedPacket] = useState<NetworkPacket | null>(null);
  const [view, setView]                   = useState<"monitor" | "analytics">("monitor");
  const [searchTerm, setSearchTerm]       = useState("");
  const [protocolFilter, setProtocolFilter] = useState("all");
  const [threatFilter, setThreatFilter]   = useState("all");
  const [wsMode, setWsMode]               = useState<"connecting" | "mock" | "tshark" | "offline">("connecting");
  const [totalReceived, setTotalReceived] = useState(0);
  const [alertsVisible, setAlertsVisible] = useState(true);

  const wsRef       = useRef<WebSocket | null>(null);
  const reconnectRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ── WebSocket ────────────────────────────────────────────────────────────────
  const connect = useCallback(() => {
    try {
      const ws = new WebSocket(WS_URL);
      wsRef.current = ws;

      ws.onopen = () => setWsMode("mock"); // status message will refine this

      ws.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          if (msg.type === "packet") {
            setPackets(prev => [msg.data, ...prev].slice(0, MAX_PACKETS));
            setTotalReceived(n => n + 1);
          } else if (msg.type === "alert") {
            setAlerts(prev => [msg.data, ...prev].slice(0, 100));
          } else if (msg.type === "status") {
            setWsMode(msg.data.mode === "tshark" ? "tshark" : "mock");
          }
        } catch { /* skip */ }
      };

      ws.onclose = () => {
        setWsMode("offline");
        reconnectRef.current = setTimeout(connect, 3000);
      };
      ws.onerror = () => ws.close();
    } catch {
      setWsMode("offline");
      reconnectRef.current = setTimeout(connect, 3000);
    }
  }, []);

  useEffect(() => {
    connect();
    return () => {
      wsRef.current?.close();
      if (reconnectRef.current) clearTimeout(reconnectRef.current);
    };
  }, [connect]);

  // ── Derived state ────────────────────────────────────────────────────────────
  const filteredPackets = packets.filter(p => {
    const s = searchTerm.toLowerCase();
    const matchSearch = !s ||
      p.source.toLowerCase().includes(s) ||
      p.destination.toLowerCase().includes(s) ||
      p.protocol.toLowerCase().includes(s) ||
      p.info.toLowerCase().includes(s);
    return matchSearch &&
      (protocolFilter === "all" || p.protocol === protocolFilter) &&
      (threatFilter   === "all" || p.threatLevel === threatFilter);
  });

  const threatsDetected = packets.filter(p => p.threatLevel !== "safe").length;
  const avgPacketSize   = packets.length > 0
    ? Math.round(packets.reduce((s, p) => s + p.length, 0) / packets.length) : 0;

  const protocolData = ["TCP","UDP","HTTP","HTTPS","DNS","ICMP","ARP"].map(proto => ({
    name: proto,
    value: packets.filter(p => p.protocol === proto).length,
    color: ({ TCP:"#3b82f6", UDP:"#8b5cf6", HTTP:"#22c55e", HTTPS:"#10b981", DNS:"#f59e0b", ICMP:"#ec4899", ARP:"#06b6d4" } as Record<string,string>)[proto] ?? "#94a3b8",
  })).filter(d => d.value > 0);

  const threatData = [
    { name:"Safe",     count: packets.filter(p => p.threatLevel === "safe").length,     color:"#10b981" },
    { name:"Low",      count: packets.filter(p => p.threatLevel === "low").length,      color:"#f59e0b" },
    { name:"Medium",   count: packets.filter(p => p.threatLevel === "medium").length,   color:"#f97316" },
    { name:"High",     count: packets.filter(p => p.threatLevel === "high").length,     color:"#ef4444" },
    { name:"Critical", count: packets.filter(p => p.threatLevel === "critical").length, color:"#ff1744" },
  ];

  // Build a simple 15-bucket traffic trend from recent packets
  const trafficTrend = (() => {
    const buckets: Record<number, number> = {};
    packets.slice(0, 750).forEach((_, i) => {
      const b = Math.floor(i / 50);
      buckets[b] = (buckets[b] || 0) + 1;
    });
    return Object.entries(buckets).slice(0, 15).reverse().map(([k, v]) => ({
      time: `${(14 - parseInt(k)) * 5}s`,
      packets: v,
    }));
  })();

  const activeAlerts = alerts.length;

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div style={{
      display: "flex", flexDirection: "column",
      height: "calc(100vh - 38px)", overflow: "hidden",
      background: "var(--bg)", color: "var(--text)",
      fontFamily: "var(--font-ui)",
    }}>

      {/* ── Header ─────────────────────────────────────────────────────────── */}
      <header style={{
        display: "flex", alignItems: "center", gap: 16,
        padding: "0 18px", height: 50, flexShrink: 0,
        background: "var(--surface)",
        borderBottom: "1px solid var(--border)",
        zIndex: 20,
      }}>
        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 9, marginRight: 4 }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
              stroke="#00d4ff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span style={{ fontSize: 14, fontWeight: 700, letterSpacing: "-0.01em" }}>PacketLens</span>
          <span style={{
            fontSize: 9, fontWeight: 700, letterSpacing: "0.08em",
            background: "rgba(0,212,255,0.1)", color: "var(--accent)",
            border: "1px solid rgba(0,212,255,0.22)", padding: "2px 6px", borderRadius: 3,
          }}>WIRESHARK</span>
        </div>

        {/* Live status */}
        <StatusDot mode={wsMode} />

        <div style={{ width: 1, height: 18, background: "var(--border)", margin: "0 4px" }} />

        {/* Stats pills */}
        <StatPill value={totalReceived} label="packets" />
        <StatPill value={threatsDetected} label="threats"
          color={threatsDetected > 0 ? "var(--high)" : "var(--safe)"} />
        <StatPill value={activeAlerts} label="alerts"
          color={activeAlerts > 0 ? "var(--low)" : "var(--text-muted)"} />

        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 10.5, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
            {wsMode === "tshark" && "● tshark · live capture"}
            {wsMode === "mock"   && "◐ demo mode · run: sudo node server.js"}
            {wsMode === "offline" && "○ reconnecting…"}
            {wsMode === "connecting" && "◌ connecting…"}
          </span>
          {/* Alerts toggle */}
          <button
            className="hd-btn"
            onClick={() => setAlertsVisible(v => !v)}
            style={{ fontSize: 11, padding: "4px 10px", position: "relative" }}
          >
            Alerts
            {activeAlerts > 0 && (
              <span style={{
                position: "absolute", top: -4, right: -4,
                width: 16, height: 16, borderRadius: "50%",
                background: "var(--critical)", color: "#fff",
                fontSize: 9, fontWeight: 700,
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>{Math.min(activeAlerts, 99)}</span>
            )}
          </button>
        </div>
      </header>

      {/* ── Tab Bar ─────────────────────────────────────────────────────────── */}
      <div style={{
        display: "flex", gap: 2, padding: "8px 16px 0",
        background: "var(--surface)", borderBottom: "1px solid var(--border)", flexShrink: 0,
      }}>
        {(["monitor", "analytics"] as const).map(tab => (
          <button
            key={tab}
            className={`hd-btn ${view === tab ? "tab-active" : ""}`}
            onClick={() => setView(tab)}
            style={{
              padding: "5px 18px", fontWeight: 600,
              borderRadius: "4px 4px 0 0", marginBottom: -1,
              ...(view === tab
                ? { background: "var(--card)", borderColor: "var(--border)", borderBottomColor: "var(--card)" }
                : { background: "transparent", borderColor: "transparent" }
              ),
            }}
          >
            {tab === "monitor" ? "Monitor" : "Analytics"}
          </button>
        ))}
      </div>

      {/* ── Content ─────────────────────────────────────────────────────────── */}
      <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        {view === "monitor" ? (
          <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}>

            {/* Alerts panel (collapsible) */}
            {alertsVisible && activeAlerts > 0 && (
              <AlertsPanel
                alerts={alerts}
                onDismiss={(id) => setAlerts(prev => prev.filter(a => a.id !== id))}
              />
            )}

            {/* Filter bar */}
            <FilterBar
              searchTerm={searchTerm}         onSearchChange={setSearchTerm}
              protocolFilter={protocolFilter} onProtocolFilterChange={setProtocolFilter}
              threatFilter={threatFilter}     onThreatFilterChange={setThreatFilter}
              onClearFilters={() => { setSearchTerm(""); setProtocolFilter("all"); setThreatFilter("all"); }}
              isCapturing={wsMode === "tshark" || wsMode === "mock"}
              packetCount={filteredPackets.length}
            />

            {/* Packet table + details split */}
            <div style={{ flex: 1, overflow: "hidden", display: "flex", gap: 0 }}>
              <div style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column", borderRight: "1px solid var(--border)" }}>
                <NetworkTrafficTable
                  packets={filteredPackets}
                  onPacketSelect={setSelectedPacket}
                  selectedPacketId={selectedPacket?.id}
                />
              </div>
              <div style={{ width: 380, overflow: "hidden", display: "flex", flexDirection: "column", flexShrink: 0 }}>
                <PacketDetails packet={selectedPacket} />
              </div>
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, overflow: "auto", padding: 16 }}>
            <StatsDashboard
              protocolData={protocolData}
              threatData={threatData}
              trafficTrend={trafficTrend}
              totalPackets={packets.length}
              threatsDetected={threatsDetected}
              avgPacketSize={avgPacketSize}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// ─── PrototypeViewer (nav shell) ──────────────────────────────────────────────
export function PrototypeViewer() {
  const [currentDesign, setCurrentDesign] = useState("final");

  const renderDesign = () => {
    switch (currentDesign) {
      case "final":         return <FinalDesign />;
      case "documentation": return <DesignDocumentation />;
      case "learnings":     return <DesignLearnings />;
      case "alt1":          return <AlternativeDesign1 />;
      case "alt2":          return <AlternativeDesign2 />;
      case "alt3":          return <AlternativeDesign3 />;
      default:              return <FinalDesign />;
    }
  };

  return (
    <>
      <DesignNavigation currentView={currentDesign} onViewChange={setCurrentDesign} />
      {renderDesign()}
    </>
  );
}
