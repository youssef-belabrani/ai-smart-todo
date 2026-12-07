// src/components/Header.jsx
import React from "react";

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "28px 40px 0",
    marginBottom: "8px",
  },
  logo: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
  },
  logoIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "12px",
    background: "linear-gradient(135deg, #7c6aff, #a855f7)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    boxShadow: "0 4px 16px rgba(124, 106, 255, 0.4)",
  },
  logoText: {
    fontFamily: "var(--font-display)",
    fontSize: "24px",
    color: "var(--text-primary)",
    letterSpacing: "-0.5px",
  },
  logoSub: {
    fontSize: "11px",
    color: "var(--accent-primary)",
    fontWeight: 600,
    letterSpacing: "2px",
    textTransform: "uppercase",
  },
  badge: {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    background: "rgba(124, 106, 255, 0.12)",
    border: "1px solid rgba(124, 106, 255, 0.25)",
    borderRadius: "20px",
    padding: "6px 14px",
    fontSize: "12px",
    color: "var(--accent-primary)",
    fontWeight: 500,
  },
  dot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#4ade80",
    boxShadow: "0 0 8px rgba(74, 222, 128, 0.7)",
    animation: "pulse-glow 2s infinite",
  },
};

export default function Header() {
  const now = new Date();
  const greeting =
    now.getHours() < 12 ? "Good morning" : now.getHours() < 17 ? "Good afternoon" : "Good evening";
  const day = now.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });

  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <div style={styles.logoIcon}>✦</div>
        <div>
          <div style={styles.logoText}>AI Todo</div>
          <div style={styles.logoSub}>Smart Assistant</div>
        </div>
      </div>

      <div style={{ textAlign: "right" }}>
        <div style={{ fontSize: "13px", color: "var(--text-secondary)", marginBottom: "4px" }}>
          {greeting} 👋
        </div>
        <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>{day}</div>
      </div>

      <div style={styles.badge}>
        <div style={styles.dot} />
        AI Active
      </div>
    </header>
  );
}
