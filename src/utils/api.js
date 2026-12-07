// src/utils/api.js — All API calls to the backend

const BASE = "/api";

export async function analyzeTask(task, existingTasks = []) {
  try {
    const res = await fetch(`${BASE}/analyze-task`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, existingTasks }),
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("analyzeTask error:", err);
    // Fallback if server is down
    return {
      priority: "medium",
      category: "other",
      estimatedMinutes: 30,
      subtasks: ["Step 1", "Step 2", "Step 3"],
      tags: ["task", "todo"],
      motivationalNote: "You've got this! Break it down step by step.",
      scheduleSuggestion: "anytime",
    };
  }
}

export async function planDay(tasks) {
  try {
    const res = await fetch(`${BASE}/plan-day`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tasks }),
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    return data || null;
  } catch (err) {
    console.error("planDay error:", err);
    // Fallback plan built from current task data
    const pending = tasks.filter((t) => !t.completed);
    const sorted = [...pending].sort((a, b) => {
      const priorityOrder = { high: 0, medium: 1, low: 2 };
      const comparePriority = (priorityOrder[a.priority] ?? 1) - (priorityOrder[b.priority] ?? 1);
      if (comparePriority !== 0) return comparePriority;
      if (a.deadline && b.deadline) return new Date(a.deadline) - new Date(b.deadline);
      return (a.estimatedMinutes || 0) - (b.estimatedMinutes || 0);
    });

    const plan = sorted.slice(0, 4).map((t, i) => ({
      taskId: t.id,
      timeSlot: `${9 + i * 2}:00 AM`,
      reason: `${t.priority || "medium"} priority task with ${t.estimatedMinutes || 30} mins`,
    }));

    return {
      plan,
      totalHours: Math.round(sorted.reduce((sum, t) => sum + (t.estimatedMinutes || 0), 0) / 60),
      advice: "Start with the most important tasks and keep the momentum going.",
      focusTask: sorted[0]?.id,
    };
  }
}

export async function chatWithAI(message, tasks = []) {
  try {
    const res = await fetch(`${BASE}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, tasks }),
    });
    if (!res.ok) throw new Error(`API error: ${res.status}`);
    const data = await res.json();
    return data.reply;
  } catch (err) {
    console.error("chat error:", err);
    return "I'm here to help with your tasks! The server connection might be temporarily unavailable, but I'm still ready to assist.";
  }
}
