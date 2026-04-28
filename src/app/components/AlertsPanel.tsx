// AlertsPanel — HD real-time security alerts strip
export interface SecurityAlert {
  id: string;
  timestamp: string;
  severity: "info" | "warning" | "error" | "critical";
  title: string;
  description: string;
  source?: string;
  rule?: string;
}

interface Props {
  alerts: SecurityAlert[];
  onDismiss?: (id: string) => void;
}

const SEVERITY_ICONS: Record<string, string> = {
  critical: "⬟",
  error:    "▲",
  warning:  "◆",
  info:     "●",
};

const SEVERITY_LABEL: Record<string, string> = {
  critical: "CRITICAL",
  error:    "HIGH",
  warning:  "WARNING",
  info:     "INFO",
};

const SEVERITY_COLOR: Record<string, string> = {
  critical: "#ff1744",
  error:    "#ef4444",
  warning:  "#f59e0b",
  info:     "#00d4ff",
};

export function AlertsPanel({ alerts, onDismiss }: Props) {
  if (alerts.length === 0) return null;

  return (
    <div style={{
      flexShrink: 0,
      maxHeight: 180,
      overflowY: "auto",
      borderBottom: "1px solid var(--border)",
      background: "var(--surface)",
    }}>
      {/* Strip header */}
      <div style={{
        display: "flex", alignItems: "center", gap: 8,
        padding: "6px 14px",
        borderBottom: "1px solid var(--border)",
        position: "sticky", top: 0, background: "var(--surface)", zIndex: 1,
      }}>
        <div style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "var(--critical)",
          boxShadow: "0 0 6px rgba(255,23,68,0.6)",
          animation: "pulse-live 1.2s ease-in-out infinite",
        }} />
        <span style={{
          fontSize: 10, fontWeight: 700, textTransform: "uppercase",
          letterSpacing: "0.09em", color: "var(--text-2)",
        }}>
          Active Alerts
        </span>
        <span style={{
          fontSize: 9, fontWeight: 700, fontFamily: "var(--font-mono)",
          background: "rgba(255,23,68,0.15)", color: "var(--critical)",
          border: "1px solid rgba(255,23,68,0.3)",
          padding: "1px 6px", borderRadius: 2,
        }}>
          {alerts.length}
        </span>
        {onDismiss && (
          <button
            className="hd-btn dismiss"
            style={{ marginLeft: "auto", fontSize: 10 }}
            onClick={() => alerts.forEach(a => onDismiss(a.id))}
          >
            Dismiss all
          </button>
        )}
      </div>

      {/* Alert rows */}
      <div>
        {alerts.map(alert => (
          <div
            key={alert.id}
            className={`alert-${alert.severity}`}
            style={{
              display: "flex", alignItems: "flex-start", gap: 10,
              padding: "8px 14px",
              borderBottom: "1px solid rgba(30,45,74,0.4)",
            }}
          >
            {/* Severity icon */}
            <div style={{
              flexShrink: 0, paddingTop: 1,
              fontSize: 10, color: SEVERITY_COLOR[alert.severity],
              fontWeight: 700,
            }}>
              {SEVERITY_ICONS[alert.severity]}
            </div>

            {/* Content */}
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                <span style={{
                  fontSize: 11, fontWeight: 600, color: SEVERITY_COLOR[alert.severity],
                  textTransform: "uppercase", letterSpacing: "0.04em",
                }}>
                  {SEVERITY_LABEL[alert.severity]}
                </span>
                <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text)" }}>
                  {alert.title}
                </span>
              </div>
              <div style={{ fontSize: 11, color: "var(--text-2)", marginTop: 2, lineHeight: 1.4 }}>
                {alert.description}
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 3 }}>
                {alert.source && (
                  <span style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                    src: {alert.source}
                  </span>
                )}
                {alert.rule && (
                  <span style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                    {alert.rule}
                  </span>
                )}
                <span style={{ fontSize: 10, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                  {alert.timestamp}
                </span>
              </div>
            </div>

            {/* Dismiss */}
            {onDismiss && (
              <button
                className="hd-btn dismiss"
                style={{ flexShrink: 0, paddingTop: 2 }}
                onClick={() => onDismiss(alert.id)}
              >
                ✕
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
