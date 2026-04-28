// DesignNavigation — HD dark prototype navigation bar
import { useState } from "react";

interface DesignNavigationProps {
  onViewChange: (view: string) => void;
  currentView: string;
}

const VIEWS = [
  { id: "final",         label: "HD Prototype",   accent: "#00d4ff" },
  { id: "documentation", label: "Documentation",   accent: "#94a3b8" },
  { id: "learnings",     label: "Learnings",       accent: "#94a3b8" },
  { id: "alt1",          label: "Alt #1 Dashboard",accent: "#4a5568" },
  { id: "alt2",          label: "Alt #2 Terminal", accent: "#4a5568" },
  { id: "alt3",          label: "Alt #3 Cards",    accent: "#4a5568" },
];

const NAV_H = 38; // px — must match the spacer below

export function DesignNavigation({ onViewChange, currentView }: DesignNavigationProps) {
  const [open, setOpen] = useState(true);

  return (
    <>
      {/* Fixed dark nav bar */}
      <div style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 9999,
        height: NAV_H,
        display: "flex", alignItems: "center", gap: 6,
        padding: "0 14px",
        background: "#050810",
        borderBottom: "1px solid #1e2d4a",
        fontFamily: "var(--font-ui, 'Inter', sans-serif)",
      }}>
        {/* Label */}
        <span style={{
          fontSize: 10, fontWeight: 700, letterSpacing: "0.08em",
          color: "#4a5568", textTransform: "uppercase", marginRight: 6, whiteSpace: "nowrap",
        }}>
          HCI · Milestone 3
        </span>

        <div style={{ width: 1, height: 16, background: "#1e2d4a", flexShrink: 0 }} />

        {/* View buttons */}
        {open && VIEWS.map(v => (
          <button
            key={v.id}
            onClick={() => onViewChange(v.id)}
            style={{
              display: "inline-flex", alignItems: "center", gap: 5,
              padding: "3px 10px", borderRadius: 3,
              border: `1px solid ${currentView === v.id ? v.accent : "#1e2d4a"}`,
              background: currentView === v.id ? `rgba(${v.id === "final" ? "0,212,255" : "148,163,184"},0.08)` : "transparent",
              color: currentView === v.id ? (v.id === "final" ? "#00d4ff" : "#94a3b8") : "#4a5568",
              fontSize: 11, fontWeight: currentView === v.id ? 600 : 400,
              cursor: "pointer", transition: "all 0.1s",
              fontFamily: "var(--font-ui, 'Inter', sans-serif)",
            }}
          >
            {v.id === "final" && (
              <svg width="9" height="9" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                  stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            )}
            {v.label}
          </button>
        ))}

        <button
          onClick={() => setOpen(o => !o)}
          style={{
            marginLeft: "auto", padding: "2px 8px", borderRadius: 3,
            border: "1px solid #1e2d4a", background: "transparent",
            color: "#4a5568", fontSize: 10, cursor: "pointer",
            fontFamily: "var(--font-ui, 'Inter', sans-serif)",
          }}
        >
          {open ? "▲" : "▼ Views"}
        </button>
      </div>

      {/* Spacer — keeps content from hiding under fixed bar */}
      <div style={{ height: NAV_H, flexShrink: 0 }} />
    </>
  );
}
