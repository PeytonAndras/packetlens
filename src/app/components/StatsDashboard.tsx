// StatsDashboard — HD Analytics view with real recharts
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area,
} from "recharts";

interface Props {
  protocolData: Array<{ name: string; value: number; color: string }>;
  threatData:   Array<{ name: string; count: number; color: string }>;
  trafficTrend: Array<{ time: string; packets: number }>;
  totalPackets:     number;
  threatsDetected:  number;
  avgPacketSize:    number;
}

const CARD_ACCENTS: Record<string, string> = {
  total:    "#00d4ff",
  threats:  "#ef4444",
  avg:      "#8b5cf6",
  status:   "#10b981",
};

function StatCard({ title, value, unit, sub, accentKey, icon }:
  { title: string; value: string | number; unit?: string; sub?: string; accentKey: string; icon: React.ReactNode }) {
  const color = CARD_ACCENTS[accentKey];
  return (
    <div className="hd-stat-card" style={{ borderTop: `2px solid ${color}` }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <div className="stat-label">{title}</div>
          <div className="stat-value" style={{ color }}>
            {typeof value === "number" ? value.toLocaleString() : value}
            {unit && <span style={{ fontSize: 14, fontWeight: 400, color: "var(--text-2)", marginLeft: 4 }}>{unit}</span>}
          </div>
          {sub && <div className="stat-sub">{sub}</div>}
        </div>
        <div style={{ opacity: 0.18, flexShrink: 0, marginTop: 2 }}>{icon}</div>
      </div>
    </div>
  );
}

// Custom pie label
const renderPieLabel = ({ cx, cy, midAngle, outerRadius, name, percent }: any) => {
  if (percent < 0.04) return null;
  const RAD = Math.PI / 180;
  const rx = cx + (outerRadius + 22) * Math.cos(-midAngle * RAD);
  const ry = cy + (outerRadius + 22) * Math.sin(-midAngle * RAD);
  return (
    <text x={rx} y={ry} textAnchor={rx > cx ? "start" : "end"} dominantBaseline="central"
      fill="var(--text-2)" fontSize={10} fontFamily="var(--font-mono)">
      {name} {(percent * 100).toFixed(0)}%
    </text>
  );
};

// Custom tooltip
const DarkTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "var(--elevated)", border: "1px solid var(--border-2)",
      borderRadius: 6, padding: "8px 12px",
      fontFamily: "var(--font-ui)", fontSize: 12, color: "var(--text)",
      boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
    }}>
      {label && <div style={{ color: "var(--text-2)", marginBottom: 4, fontSize: 11 }}>{label}</div>}
      {payload.map((p: any, i: number) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: p.fill || p.color }} />
          <span style={{ color: "var(--text-2)" }}>{p.name}:</span>
          <span style={{ fontWeight: 600, fontFamily: "var(--font-mono)" }}>
            {typeof p.value === "number" ? p.value.toLocaleString() : p.value}
          </span>
        </div>
      ))}
    </div>
  );
};

export function StatsDashboard({ protocolData, threatData, trafficTrend, totalPackets, threatsDetected, avgPacketSize }: Props) {
  const threatPct = totalPackets > 0 ? ((threatsDetected / totalPackets) * 100).toFixed(1) : "0.0";
  const statusOk  = threatsDetected === 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

      {/* ── Stat Cards ──────────────────────────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
        <StatCard
          title="Total Packets" value={totalPackets} accentKey="total"
          sub="since session start"
          icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" stroke="white" strokeWidth="1.5"/></svg>}
        />
        <StatCard
          title="Threats Detected" value={threatsDetected} accentKey="threats"
          sub={`${threatPct}% of traffic`}
          icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="white" strokeWidth="1.5"/><line x1="12" y1="9" x2="12" y2="13" stroke="white" strokeWidth="1.5" strokeLinecap="round"/><line x1="12" y1="17" x2="12.01" y2="17" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>}
        />
        <StatCard
          title="Avg Packet Size" value={avgPacketSize} unit="B" accentKey="avg"
          sub="mean frame length"
          icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><line x1="18" y1="20" x2="18" y2="10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/><line x1="12" y1="20" x2="12" y2="4" stroke="white" strokeWidth="1.5" strokeLinecap="round"/><line x1="6" y1="20" x2="6" y2="14" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>}
        />
        <StatCard
          title="Network Status" value={statusOk ? "CLEAN" : "ALERT"} accentKey="status"
          sub={statusOk ? "No threats detected" : `${threatsDetected} active threats`}
          icon={<svg width="36" height="36" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/></svg>}
        />
      </div>

      {/* ── Charts Row ──────────────────────────────────────────────────── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>

        {/* Protocol Distribution Pie */}
        <div className="hd-panel">
          <div className="hd-panel-header">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
              <path d="M21.21 15.89A10 10 0 118 2.83" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M22 12A10 10 0 0012 2v10z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
            </svg>
            Protocol Distribution
          </div>
          <div style={{ padding: "16px 8px" }}>
            {protocolData.length === 0 ? (
              <div style={{ height: 200, display: "flex", alignItems: "center", justifyContent: "center", color: "var(--text-muted)", fontSize: 12 }}>
                No data yet
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={protocolData}
                    cx="50%" cy="50%"
                    innerRadius={55} outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    labelLine={false}
                    label={renderPieLabel}
                  >
                    {protocolData.map((entry, i) => (
                      <Cell key={i} fill={entry.color} stroke="var(--bg)" strokeWidth={2} />
                    ))}
                  </Pie>
                  <Tooltip content={<DarkTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        {/* Threat Level Bar Chart */}
        <div className="hd-panel">
          <div className="hd-panel-header">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
              <line x1="18" y1="20" x2="18" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="12" y1="20" x2="12" y2="4"  stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <line x1="6"  y1="20" x2="6"  y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Threat Level Distribution
          </div>
          <div style={{ padding: "16px 8px 8px" }}>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={threatData} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: "var(--text-2)" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 10, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} width={30} />
                <Tooltip content={<DarkTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                <Bar dataKey="count" radius={[3, 3, 0, 0]}>
                  {threatData.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ── Traffic Over Time ────────────────────────────────────────────── */}
      <div className="hd-panel">
        <div className="hd-panel-header">
          <svg width="11" height="11" viewBox="0 0 24 24" fill="none">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Traffic Volume · Packets Over Time
        </div>
        <div style={{ padding: "16px 8px 8px" }}>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={trafficTrend} margin={{ top: 8, right: 16, bottom: 0, left: 0 }}>
              <defs>
                <linearGradient id="trafficGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="#00d4ff" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#00d4ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
              <XAxis dataKey="time" tick={{ fontSize: 10, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "var(--text-muted)" }} axisLine={false} tickLine={false} width={30} />
              <Tooltip content={<DarkTooltip />} cursor={{ stroke: "rgba(0,212,255,0.3)", strokeWidth: 1 }} />
              <Area
                type="monotone" dataKey="packets"
                stroke="#00d4ff" strokeWidth={1.5}
                fill="url(#trafficGrad)"
                dot={false} activeDot={{ r: 4, fill: "#00d4ff", stroke: "var(--bg)", strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Tshark Attribution ───────────────────────────────────────────── */}
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "10px 14px",
        background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 6,
        fontSize: 11, color: "var(--text-muted)",
      }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="var(--accent)" strokeWidth="1.5"/>
        </svg>
        <span>Powered by the open-source <strong style={{ color: "var(--accent)" }}>Wireshark/tshark</strong> dissection engine.
        Packet analysis via libpcap · IDS rules: PORT_SCAN_DETECT, FLOOD_DETECT, SUSPICIOUS_PORT, DNS_BLACKLIST</span>
      </div>
    </div>
  );
}
