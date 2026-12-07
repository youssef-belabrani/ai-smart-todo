// src/utils/helpers.js

export const CATEGORY_ICONS = {
  work: "💼",
  personal: "🏠",
  health: "💪",
  learning: "📚",
  finance: "💰",
  social: "👥",
  other: "✨",
};

export const CATEGORY_COLORS = {
  work: "#7c6aff",
  personal: "#22d3ee",
  health: "#4ade80",
  learning: "#f59e0b",
  finance: "#fb7185",
  social: "#a78bfa",
  other: "#6b7280",
};

export const PRIORITY_COLORS = {
  high: "#fb7185",
  medium: "#fbbf24",
  low: "#4ade80",
};

export const PRIORITY_LABELS = {
  high: "High",
  medium: "Medium",
  low: "Low",
};

export const SCHEDULE_LABELS = {
  morning: "🌅 Morning",
  afternoon: "☀️ Afternoon",
  evening: "🌙 Evening",
  anytime: "🕐 Anytime",
};

export function formatMinutes(minutes) {
  if (!minutes) return "";
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function formatDate(isoString) {
  if (!isoString) return "";
  const date = new Date(isoString);
  const now = new Date();
  const diff = now - date;
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function groupTasksByCategory(tasks) {
  return tasks.reduce((acc, task) => {
    const cat = task.category || "other";
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(task);
    return acc;
  }, {});
}

export function sortTasks(tasks, sortBy = "priority") {
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  return [...tasks].sort((a, b) => {
    switch (sortBy) {
      case "priority":
        return (priorityOrder[a.priority] ?? 1) - (priorityOrder[b.priority] ?? 1);
      case "created":
        return new Date(b.createdAt) - new Date(a.createdAt);
      case "time":
        return (a.estimatedMinutes ?? 0) - (b.estimatedMinutes ?? 0);
      default:
        return 0;
    }
  });
}
