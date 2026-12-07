// src/components/StatsBar.jsx
import React from "react";
import { formatMinutes } from "../utils/helpers";

const card = {
  background: "var(--bg-card)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius-md)",
  padding: "18px 22px",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  flex: 1,
  minWidth: "120px",
  transition: "border-color 0.2s, transform 0.2s",
  cursor: "default",
};

export default function StatsBar({ stats }) {
  const items = [
    { label: "Total Tasks", value: stats.total, icon: "📋", color: "#7c6aff" },
    { label: "Completed", value: stats.completed, icon: "✅", color: "#4ade80" },
    { label: "Pending", value: stats.pending, icon: "⏳", color: "#fbbf24" },
    { label: "High Priority", value: stats.highPriority, icon: "🔥", color: "#fb7185" },
    { label: "Time Left", value: formatMinutes(stats.totalMinutes), icon: "⏱️", color: "#22d3ee" },
    { label: "Done Rate", value: `${stats.completionRate}%`, icon: "📈", color: "#a855f7" },
  ];

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        padding: "0 40px",
        overflowX: "auto",
        paddingBottom: "4px",
      }}
    >
      {items.map((item) => (
        <div
          key={item.label}
          style={card}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = item.color + "55";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          <div style={{ fontSize: "18px" }}>{item.icon}</div>
          <div
            style={{
              fontSize: "26px",
              fontWeight: 700,
              color: item.color,
              fontFamily: "var(--font-display)",
              lineHeight: 1,
            }}
          >
            {item.value}
          </div>
          <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 500 }}>
            {item.label}
          </div>
        </div>
      ))}

      {/* Progress bar card */}
      <div
        style={{
          ...card,
          minWidth: "180px",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>Progress</span>
          <span style={{ fontSize: "12px", fontWeight: 600, color: "#7c6aff" }}>
            {stats.completionRate}%
          </span>
        </div>
        <div
          style={{
            height: "6px",
            background: "rgba(124,106,255,0.15)",
            borderRadius: "10px",
            overflow: "hidden",
            margin: "auto 0",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${stats.completionRate}%`,
              background: "linear-gradient(90deg, #7c6aff, #a855f7)",
              borderRadius: "10px",
              transition: "width 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
            }}
          />
        </div>
        <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
          {stats.completed} of {stats.total} tasks done
        </div>
      </div>
    </div>
  );
}
