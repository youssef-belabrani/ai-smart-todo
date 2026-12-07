// src/App.jsx — Main Application
import React, { useState, useEffect, useCallback } from "react";
import "./styles/globals.css";
import { useTasks } from "./hooks/useTasks";
import Header from "./components/Header";
import StatsBar from "./components/StatsBar";
import AddTaskForm from "./components/AddTaskForm";
import TaskList from "./components/TaskList";
import AIChat from "./components/AIChat";
import DayPlanner from "./components/DayPlanner";

export default function App() {
  const { tasks, stats, addTask, toggleTask, deleteTask, updateTask, toggleSubtask, clearCompleted } = useTasks();
  const [sidePanel, setSidePanel] = useState("chat"); // "chat" | "planner"
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);

  const showToast = useCallback((message) => {
    setToastMessage(message);
    setToastVisible(true);
  }, []);

  useEffect(() => {
    if (!toastVisible) return;
    const timer = setTimeout(() => setToastVisible(false), 3200);
    return () => clearTimeout(timer);
  }, [toastVisible]);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        gap: "24px",
        paddingBottom: "40px",
        position: "relative",
      }}
    >
      <Header />

      <StatsBar stats={stats} />

      {toastVisible && (
        <div
          style={{
            position: "fixed",
            bottom: "24px",
            right: "24px",
            zIndex: 50,
            background: "rgba(15,23,42,0.96)",
            border: "1px solid rgba(124,106,255,0.35)",
            borderRadius: "18px",
            padding: "14px 18px",
            color: "#fff",
            boxShadow: "0 20px 80px rgba(15,23,42,0.4)",
            maxWidth: "320px",
            fontSize: "13px",
            lineHeight: 1.4,
          }}
        >
          {toastMessage}
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: "20px",
          padding: "0 40px",
          alignItems: "start",
        }}
      >
        {/* Left column: main task area */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <AddTaskForm tasks={tasks} onAddTask={addTask} onNotify={showToast} />
          <TaskList
            tasks={tasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onUpdate={updateTask}
            onToggleSubtask={toggleSubtask}
            onClearCompleted={clearCompleted}
          />
        </div>

        {/* Right column: AI panel */}
        <div
          style={{
            position: "sticky",
            top: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "0",
            height: "calc(100vh - 120px)",
          }}
        >
          {/* Panel switcher */}
          <div
            style={{
              display: "flex",
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderBottom: "none",
              borderRadius: "var(--radius-lg) var(--radius-lg) 0 0",
              overflow: "hidden",
            }}
          >
            {[
              { key: "chat", label: "✦ AI Chat" },
              { key: "planner", label: "🗓 Day Plan" },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setSidePanel(tab.key)}
                style={{
                  flex: 1,
                  padding: "12px",
                  background:
                    sidePanel === tab.key
                      ? "linear-gradient(135deg, rgba(124,106,255,0.2), rgba(168,85,247,0.15))"
                      : "transparent",
                  border: "none",
                  borderBottom: sidePanel === tab.key ? "2px solid #7c6aff" : "2px solid transparent",
                  color: sidePanel === tab.key ? "var(--accent-primary)" : "var(--text-muted)",
                  fontSize: "13px",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "var(--font-body)",
                  transition: "all 0.2s",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Panel content */}
          <div
            style={{
              flex: 1,
              borderRadius: "0 0 var(--radius-lg) var(--radius-lg)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {sidePanel === "chat" ? (
              <AIChat tasks={tasks} onNotify={showToast} />
            ) : (
              <div style={{ overflowY: "auto", flex: 1 }}>
                <DayPlanner tasks={tasks} onNotify={showToast} />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
