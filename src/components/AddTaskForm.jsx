// src/components/AddTaskForm.jsx
import React, { useState, useRef } from "react";
import { analyzeTask } from "../utils/api";

export default function AddTaskForm({ tasks, onAddTask, onNotify }) {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [summary, setSummary] = useState(null);
  const inputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = input.trim();
    if (!title) {
      setError("Please enter a task description");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const analysis = await analyzeTask(title, tasks);
      const newTask = {
        title,
        ...analysis,
      };

      onAddTask(newTask);
      setSummary(newTask);
      setInput("");
      onNotify?.("Task added successfully.");
      setTimeout(() => {
        inputRef.current?.focus();
      }, 0);
    } catch (err) {
      console.error("Error during task analysis:", err);
      setError("Unable to add task. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const priorityColors = { high: "#fb7185", medium: "#fbbf24", low: "#4ade80" };

  return (
    <div style={{ padding: "0 40px" }}>
      {error && (
        <div
          style={{
            background: "rgba(239,68,68,0.1)",
            border: "1px solid rgba(239,68,68,0.5)",
            borderRadius: "var(--radius-lg)",
            padding: "12px 16px",
            marginBottom: "12px",
            fontSize: "13px",
            color: "#ef4444",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span>⚠️ {error}</span>
          <button
            onClick={() => setError(null)}
            style={{
              background: "none",
              border: "none",
              color: "#ef4444",
              cursor: "pointer",
              fontSize: "16px",
              padding: "0",
            }}
          >
            ✕
          </button>
        </div>
      )}
      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "12px",
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "var(--radius-lg)",
          padding: "6px 6px 6px 20px",
          transition: "border-color 0.2s, box-shadow 0.2s",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = "rgba(124,106,255,0.5)";
          e.currentTarget.style.boxShadow = "0 0 0 3px rgba(124,106,255,0.08)";
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            e.currentTarget.style.borderColor = "var(--border)";
            e.currentTarget.style.boxShadow = "none";
          }
        }}
      >
        <span style={{ fontSize: "20px", display: "flex", alignItems: "center" }}>✦</span>
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task… AI will analyze it instantly"
          disabled={loading}
          style={{
            flex: 1,
            background: "none",
            border: "none",
            outline: "none",
            color: "var(--text-primary)",
            fontSize: "15px",
            fontFamily: "var(--font-body)",
            padding: "10px 0",
          }}
        />
        <button
          type="submit"
          disabled={!input.trim() || loading}
          style={{
            background: loading
              ? "rgba(124,106,255,0.3)"
              : "linear-gradient(135deg, #7c6aff, #a855f7)",
            border: "none",
            borderRadius: "var(--radius-md)",
            color: "#fff",
            padding: "10px 22px",
            fontSize: "14px",
            fontWeight: 600,
            cursor: input.trim() && !loading ? "pointer" : "not-allowed",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "opacity 0.2s",
            fontFamily: "var(--font-body)",
            whiteSpace: "nowrap",
          }}
        >
          {loading ? (
            <>
              <span
                style={{
                  width: "14px",
                  height: "14px",
                  border: "2px solid rgba(255,255,255,0.4)",
                  borderTopColor: "#fff",
                  borderRadius: "50%",
                  animation: "spin 0.7s linear infinite",
                  display: "inline-block",
                }}
              />
              AI Analyzing…
            </>
          ) : (
            <>✦ Add Task</>
          )}
        </button>
      </form>

      {summary && (
        <div
          style={{
            marginTop: "12px",
            background: "var(--bg-card)",
            border: "1px solid rgba(124,106,255,0.35)",
            borderRadius: "var(--radius-lg)",
            padding: "20px",
            animation: "fadeInUp 0.3s ease",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "16px",
            }}
          >
            <span
              style={{
                background: "linear-gradient(135deg, #7c6aff, #a855f7)",
                borderRadius: "8px",
                padding: "4px 10px",
                fontSize: "11px",
                fontWeight: 700,
                color: "#fff",
                letterSpacing: "1px",
              }}
            >
              ✦ Task Added
            </span>
            <span style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
              Saved instantly to your list
            </span>
          </div>

          <div
            style={{
              fontSize: "16px",
              fontWeight: 600,
              color: "var(--text-primary)",
              marginBottom: "12px",
            }}
          >
            {summary.title}
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginBottom: "12px" }}>
            <Chip
              label={`🔥 ${summary.priority} priority`}
              color={priorityColors[summary.priority]}
            />
            <Chip label={`📁 ${summary.category}`} color="#7c6aff" />
            <Chip label={`⏱ ${summary.estimatedMinutes}m`} color="#22d3ee" />
            <Chip label={`🕐 ${summary.scheduleSuggestion}`} color="#a855f7" />
          </div>

          {summary.tags?.length > 0 && (
            <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "12px" }}>
              {summary.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "20px",
                    padding: "3px 10px",
                    fontSize: "12px",
                    color: "var(--text-secondary)",
                  }}
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {summary.subtasks?.length > 0 && (
            <div style={{ marginBottom: "12px" }}>
              <div
                style={{
                  fontSize: "11px",
                  color: "var(--text-muted)",
                  marginBottom: "6px",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                }}
              >
                AI Generated Subtasks
              </div>
              {summary.subtasks.map((st, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    fontSize: "13px",
                    color: "var(--text-secondary)",
                    padding: "3px 0",
                  }}
                >
                  <span style={{ color: "var(--accent-primary)" }}>◦</span>
                  {st}
                </div>
              ))}
            </div>
          )}

          {summary.motivationalNote && (
            <div
              style={{
                background: "rgba(124,106,255,0.08)",
                borderRadius: "var(--radius-sm)",
                padding: "10px 14px",
                fontSize: "13px",
                color: "var(--accent-primary)",
                fontStyle: "italic",
              }}
            >
              ✨ {summary.motivationalNote}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function Chip({ label, color }) {
  return (
    <span
      style={{
        background: color + "18",
        border: `1px solid ${color}40`,
        borderRadius: "20px",
        padding: "4px 12px",
        fontSize: "12px",
        fontWeight: 500,
        color: color,
      }}
    >
      {label}
    </span>
  );
}
