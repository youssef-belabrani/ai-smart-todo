// src/components/TaskList.jsx
import React, { useState } from "react";
import TaskCard from "./TaskCard";
import { sortTasks } from "../utils/helpers";

const FILTERS = ["all", "pending", "completed", "high", "medium", "low"];
const SORT_OPTIONS = [
  { value: "priority", label: "Priority" },
  { value: "created", label: "Newest" },
  { value: "time", label: "Quickest" },
];

export default function TaskList({ tasks, onToggle, onDelete, onToggleSubtask, onClearCompleted }) {
  const [filter, setFilter] = useState("all");
  const [sortBy, setSortBy] = useState("priority");
  const [search, setSearch] = useState("");

  const filtered = tasks
    .filter((t) => {
      if (search) {
        const q = search.toLowerCase();
        return (
          t.title.toLowerCase().includes(q) ||
          t.tags?.some((tag) => tag.toLowerCase().includes(q)) ||
          t.category?.toLowerCase().includes(q)
        );
      }
      if (filter === "pending") return !t.completed;
      if (filter === "completed") return t.completed;
      if (["high", "medium", "low"].includes(filter))
        return t.priority === filter && !t.completed;
      return true;
    });

  const sorted = sortTasks(filtered, sortBy);
  const hasCompleted = tasks.some((t) => t.completed);

  return (
    <div style={{ padding: "0 40px" }}>
      {/* Toolbar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "12px",
          marginBottom: "16px",
          flexWrap: "wrap",
        }}
      >
        {/* Search */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            padding: "7px 12px",
            flex: "1",
            minWidth: "180px",
          }}
        >
          <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>🔍</span>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks…"
            style={{
              background: "none",
              border: "none",
              outline: "none",
              color: "var(--text-primary)",
              fontSize: "13px",
              fontFamily: "var(--font-body)",
              width: "100%",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              style={{
                background: "none",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                fontSize: "12px",
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter pills */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              style={{
                background: filter === f ? "linear-gradient(135deg, #7c6aff, #a855f7)" : "var(--bg-card)",
                border: `1px solid ${filter === f ? "transparent" : "var(--border)"}`,
                borderRadius: "20px",
                color: filter === f ? "#fff" : "var(--text-secondary)",
                padding: "6px 14px",
                fontSize: "12px",
                fontWeight: filter === f ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.2s",
                fontFamily: "var(--font-body)",
                textTransform: "capitalize",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Sort */}
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border)",
            borderRadius: "var(--radius-sm)",
            color: "var(--text-secondary)",
            padding: "7px 12px",
            fontSize: "12px",
            cursor: "pointer",
            outline: "none",
            fontFamily: "var(--font-body)",
          }}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value} style={{ background: "#1a1a2e" }}>
              Sort: {o.label}
            </option>
          ))}
        </select>

        {/* Clear completed */}
        {hasCompleted && (
          <button
            onClick={onClearCompleted}
            style={{
              background: "rgba(251, 113, 133, 0.1)",
              border: "1px solid rgba(251, 113, 133, 0.25)",
              borderRadius: "var(--radius-sm)",
              color: "#fb7185",
              padding: "7px 14px",
              fontSize: "12px",
              cursor: "pointer",
              fontFamily: "var(--font-body)",
              whiteSpace: "nowrap",
            }}
          >
            🗑 Clear done
          </button>
        )}
      </div>

      {/* Task count */}
      <div
        style={{
          fontSize: "12px",
          color: "var(--text-muted)",
          marginBottom: "12px",
        }}
      >
        {sorted.length} task{sorted.length !== 1 ? "s" : ""}
        {search && ` matching "${search}"`}
      </div>

      {/* Task cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        {sorted.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "60px 20px",
              color: "var(--text-muted)",
              fontSize: "14px",
            }}
          >
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>✦</div>
            {search ? `No tasks match "${search}"` : "No tasks here. Add one above!"}
          </div>
        ) : (
          sorted.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
              onToggleSubtask={onToggleSubtask}
            />
          ))
        )}
      </div>
    </div>
  );
}
