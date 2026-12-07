// src/components/DayPlanner.jsx
import React, { useState } from "react";
import { planDay } from "../utils/api";

export default function DayPlanner({ tasks, onNotify }) {
  const [plan, setPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const generatePlan = async () => {
    setLoading(true);
    setError(null);
    try {
      const result = await planDay(tasks);
      if (!result || !result.plan?.length) {
        throw new Error("No plan generated");
      }
      setPlan(result);
      onNotify?.("Daily plan generated successfully.");
    } catch (err) {
      console.error("Generate plan error:", err);
      setPlan(null);
      setError("Unable to generate a schedule right now. Please try again.");
      onNotify?.("Unable to generate plan.");
    } finally {
      setLoading(false);
    }
  };

  const findTask = (id) => tasks.find((t) => t.id === id);

  return (
    <div
      style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "var(--radius-lg)",
        padding: "20px",
        height: "fit-content",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "16px",
        }}
      >
        <div>
          <div
            style={{
              fontSize: "15px",
              fontWeight: 600,
              color: "var(--text-primary)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            🗓 Day Planner
          </div>
          <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
            AI schedules your tasks
          </div>
          {error && (
            <div
              style={{
                marginTop: "8px",
                color: "#fca5a5",
                fontSize: "12px",
              }}
            >
              {error}
            </div>
          )}
        </div>
        <button
          onClick={generatePlan}
          disabled={loading || tasks.filter((t) => !t.completed).length === 0}
          style={{
            background: loading ? "rgba(124,106,255,0.3)" : "linear-gradient(135deg, #7c6aff, #a855f7)",
            border: "none",
            borderRadius: "var(--radius-sm)",
            color: "#fff",
            padding: "8px 16px",
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
            fontFamily: "var(--font-body)",
            display: "flex",
            alignItems: "center",
            gap: "6px",
          }}
        >
          {loading ? (
            <>
              <span
                style={{
                  width: "12px",
                  height: "12px",
                  border: "2px solid rgba(255,255,255,0.4)",
                  borderTopColor: "#fff",
                  borderRadius: "50%",
                  animation: "spin 0.7s linear infinite",
                  display: "inline-block",
                }}
              />
              Planning…
            </>
          ) : (
            "✦ Generate Plan"
          )}
        </button>
      </div>

      {!plan && !loading && (
        <div
          style={{
            textAlign: "center",
            padding: "30px 20px",
            color: "var(--text-muted)",
            fontSize: "13px",
          }}
        >
          <div style={{ fontSize: "28px", marginBottom: "8px" }}>🗓</div>
          Click "Generate Plan" to get an AI-optimized schedule for your day
        </div>
      )}

      {plan && (
        <div style={{ animation: "fadeInUp 0.3s ease" }}>
          {plan.advice && (
            <div
              style={{
                background: "rgba(124,106,255,0.1)",
                border: "1px solid rgba(124,106,255,0.2)",
                borderRadius: "var(--radius-sm)",
                padding: "10px 14px",
                fontSize: "13px",
                color: "var(--accent-primary)",
                fontStyle: "italic",
                marginBottom: "14px",
              }}
            >
              💡 {plan.advice}
            </div>
          )}

          {plan.totalHours && (
            <div
              style={{
                fontSize: "12px",
                color: "var(--text-muted)",
                marginBottom: "12px",
              }}
            >
              ⏱ Total estimated: {plan.totalHours}h
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {plan.plan?.map((item, i) => {
              const task = findTask(item.taskId);
              if (!task) return null;
              const isFocus = plan.focusTask === item.taskId;
              return (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: "12px",
                    alignItems: "flex-start",
                    padding: "10px 12px",
                    background: isFocus ? "rgba(124,106,255,0.1)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${isFocus ? "rgba(124,106,255,0.3)" : "var(--border)"}`,
                    borderRadius: "var(--radius-sm)",
                  }}
                >
                  <div
                    style={{
                      fontSize: "12px",
                      fontWeight: 700,
                      color: isFocus ? "var(--accent-primary)" : "var(--text-muted)",
                      minWidth: "60px",
                      paddingTop: "1px",
                    }}
                  >
                    {item.timeSlot}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "var(--text-primary)",
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                      }}
                    >
                      {isFocus && <span style={{ color: "var(--accent-primary)" }}>⭐</span>}
                      {task.title}
                    </div>
                    {item.reason && (
                      <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                        {item.reason}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
