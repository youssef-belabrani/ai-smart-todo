// src/components/TaskCard.jsx
import React, { useState } from "react";
import {
  CATEGORY_ICONS,
  PRIORITY_COLORS,
  formatMinutes,
  formatDate,
  SCHEDULE_LABELS,
} from "../utils/helpers";

export default function TaskCard({ task, onToggle, onDelete, onToggleSubtask }) {
  const [expanded, setExpanded] = useState(false);
  const [hovered, setHovered] = useState(false);

  const priorityColor = PRIORITY_COLORS[task.priority] || "#7c6aff";
  const catIcon = CATEGORY_ICONS[task.category] || "✨";
  const subtasksDone = task.subtasks?.filter((s) => s.done).length || 0;
  const subtasksTotal = task.subtasks?.length || 0;
  const progress = subtasksTotal > 0 ? (subtasksDone / subtasksTotal) * 100 : 0;

  return (
    <div
      style={{
        background: hovered && !task.completed ? "var(--bg-card-hover)" : "var(--bg-card)",
        border: `1px solid ${hovered ? "var(--border-hover)" : "var(--border)"}`,
        borderLeft: `3px solid ${task.completed ? "var(--text-muted)" : priorityColor}`,
        borderRadius: "var(--radius-md)",
        padding: "16px 18px",
        transition: "all 0.2s ease",
        opacity: task.completed ? 0.6 : 1,
        animation: "fadeInUp 0.3s ease",
        cursor: "default",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Main row */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: "12px" }}>
        {/* Checkbox */}
        <button
          onClick={() => onToggle(task.id)}
          title={task.completed ? "Mark pending" : "Mark done"}
          style={{
            width: "22px",
            height: "22px",
            borderRadius: "6px",
            border: `2px solid ${task.completed ? priorityColor : "var(--text-muted)"}`,
            background: task.completed ? priorityColor : "transparent",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
            fontSize: "12px",
            fontWeight: 700,
            flexShrink: 0,
            marginTop: "1px",
            transition: "all 0.2s",
          }}
        >
          {task.completed ? "✓" : ""}
        </button>

        {/* Content */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "14px" }}>{catIcon}</span>
            <span
              style={{
                fontSize: "15px",
                fontWeight: 500,
                color: task.completed ? "var(--text-muted)" : "var(--text-primary)",
                textDecoration: task.completed ? "line-through" : "none",
                flex: 1,
                minWidth: 0,
              }}
            >
              {task.title}
            </span>

            {/* Priority badge */}
            <span
              style={{
                background: priorityColor + "20",
                border: `1px solid ${priorityColor}40`,
                borderRadius: "20px",
                padding: "2px 8px",
                fontSize: "11px",
                fontWeight: 600,
                color: priorityColor,
                flexShrink: 0,
              }}
            >
              {task.priority}
            </span>
          </div>

          {/* Meta row */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              marginTop: "8px",
              flexWrap: "wrap",
            }}
          >
            {task.estimatedMinutes && (
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                ⏱ {formatMinutes(task.estimatedMinutes)}
              </span>
            )}
            {task.scheduleSuggestion && task.scheduleSuggestion !== "anytime" && (
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                {SCHEDULE_LABELS[task.scheduleSuggestion]}
              </span>
            )}
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
              {formatDate(task.createdAt)}
            </span>

            {/* Subtask progress */}
            {subtasksTotal > 0 && (
              <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                📎 {subtasksDone}/{subtasksTotal} subtasks
              </span>
            )}

            {/* Tags */}
            {task.tags?.slice(0, 3).map((tag) => (
              <span
                key={tag}
                style={{
                  background: "rgba(255,255,255,0.04)",
                  borderRadius: "10px",
                  padding: "1px 7px",
                  fontSize: "11px",
                  color: "var(--text-muted)",
                }}
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Subtask progress bar */}
          {subtasksTotal > 0 && (
            <div
              style={{
                height: "3px",
                background: "rgba(255,255,255,0.08)",
                borderRadius: "10px",
                marginTop: "10px",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  height: "100%",
                  width: `${progress}%`,
                  background: `linear-gradient(90deg, ${priorityColor}, ${priorityColor}aa)`,
                  borderRadius: "10px",
                  transition: "width 0.5s ease",
                }}
              />
            </div>
          )}
        </div>

        {/* Action buttons */}
        <div
          style={{
            display: "flex",
            gap: "6px",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.2s",
            flexShrink: 0,
          }}
        >
          {subtasksTotal > 0 && (
            <button
              onClick={() => setExpanded((e) => !e)}
              title="Show subtasks"
              style={actionBtn("#7c6aff")}
            >
              {expanded ? "▲" : "▼"}
            </button>
          )}
          <button
            onClick={() => onDelete(task.id)}
            title="Delete task"
            style={actionBtn("#fb7185")}
          >
            ✕
          </button>
        </div>
      </div>

      {/* Motivational note */}
      {task.motivationalNote && !task.completed && hovered && (
        <div
          style={{
            marginTop: "10px",
            marginLeft: "34px",
            fontSize: "12px",
            color: "var(--accent-primary)",
            fontStyle: "italic",
            animation: "fadeIn 0.2s ease",
          }}
        >
          ✨ {task.motivationalNote}
        </div>
      )}

      {/* Expanded subtasks */}
      {expanded && subtasksTotal > 0 && (
        <div
          style={{
            marginTop: "12px",
            marginLeft: "34px",
            animation: "fadeInUp 0.2s ease",
          }}
        >
          {task.subtasks.map((st) => (
            <div
              key={st.id}
              onClick={() => onToggleSubtask(task.id, st.id)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "5px 0",
                cursor: "pointer",
                borderRadius: "6px",
              }}
            >
              <div
                style={{
                  width: "16px",
                  height: "16px",
                  borderRadius: "4px",
                  border: `1.5px solid ${st.done ? "#4ade80" : "var(--text-muted)"}`,
                  background: st.done ? "#4ade80" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  color: "#fff",
                  flexShrink: 0,
                  transition: "all 0.15s",
                }}
              >
                {st.done ? "✓" : ""}
              </div>
              <span
                style={{
                  fontSize: "13px",
                  color: st.done ? "var(--text-muted)" : "var(--text-secondary)",
                  textDecoration: st.done ? "line-through" : "none",
                }}
              >
                {st.text}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function actionBtn(color) {
  return {
    background: color + "18",
    border: `1px solid ${color}40`,
    borderRadius: "8px",
    color: color,
    width: "28px",
    height: "28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    fontSize: "11px",
    fontWeight: 700,
    transition: "background 0.15s",
  };
}
