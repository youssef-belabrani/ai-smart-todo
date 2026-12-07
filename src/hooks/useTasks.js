// src/hooks/useTasks.js — Central task state management with localStorage persistence

import { useState, useEffect, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "ai-smart-todo-tasks";

const defaultTasks = [
  {
    id: uuidv4(),
    title: "Review quarterly report",
    priority: "high",
    category: "work",
    estimatedMinutes: 60,
    tags: ["report", "quarterly"],
    subtasks: [
      { id: uuidv4(), text: "Check financial figures", done: false },
      { id: uuidv4(), text: "Prepare summary", done: false },
    ],
    completed: false,
    motivationalNote: "A clear report sets the stage for a strong quarter!",
    scheduleSuggestion: "morning",
    createdAt: new Date().toISOString(),
    completedAt: null,
  },
  {
    id: uuidv4(),
    title: "30-minute morning run",
    priority: "medium",
    category: "health",
    estimatedMinutes: 30,
    tags: ["exercise", "routine"],
    subtasks: [],
    completed: false,
    motivationalNote: "Movement fuels your best thinking!",
    scheduleSuggestion: "morning",
    createdAt: new Date().toISOString(),
    completedAt: null,
  },
  {
    id: uuidv4(),
    title: "Learn React hooks documentation",
    priority: "low",
    category: "learning",
    estimatedMinutes: 45,
    tags: ["react", "coding"],
    subtasks: [
      { id: uuidv4(), text: "Read useState docs", done: true },
      { id: uuidv4(), text: "Read useEffect docs", done: false },
    ],
    completed: false,
    motivationalNote: "Every page read is a skill earned.",
    scheduleSuggestion: "afternoon",
    createdAt: new Date().toISOString(),
    completedAt: null,
  },
];

export function useTasks() {
  const [tasks, setTasks] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultTasks;
    } catch {
      return defaultTasks;
    }
  });

  // Persist to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = useCallback((taskData) => {
    const newTask = {
      id: uuidv4(),
      title: taskData.title,
      priority: taskData.priority || "medium",
      category: taskData.category || "other",
      estimatedMinutes: taskData.estimatedMinutes || 30,
      tags: taskData.tags || [],
      subtasks: (taskData.subtasks || []).map((text) => ({
        id: uuidv4(),
        text,
        done: false,
      })),
      completed: false,
      motivationalNote: taskData.motivationalNote || "",
      scheduleSuggestion: taskData.scheduleSuggestion || "anytime",
      createdAt: new Date().toISOString(),
      completedAt: null,
    };
    setTasks((prev) => [newTask, ...prev]);
    return newTask;
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, completed: !t.completed, completedAt: !t.completed ? new Date().toISOString() : null }
          : t
      )
    );
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const updateTask = useCallback((id, updates) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...updates } : t)));
  }, []);

  const toggleSubtask = useCallback((taskId, subtaskId) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === taskId
          ? {
              ...t,
              subtasks: t.subtasks.map((st) =>
                st.id === subtaskId ? { ...st, done: !st.done } : st
              ),
            }
          : t
      )
    );
  }, []);

  const clearCompleted = useCallback(() => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  }, []);

  // Computed stats
  const stats = {
    total: tasks.length,
    completed: tasks.filter((t) => t.completed).length,
    pending: tasks.filter((t) => !t.completed).length,
    highPriority: tasks.filter((t) => t.priority === "high" && !t.completed).length,
    completionRate: tasks.length > 0 ? Math.round((tasks.filter((t) => t.completed).length / tasks.length) * 100) : 0,
    totalMinutes: tasks.filter((t) => !t.completed).reduce((sum, t) => sum + (t.estimatedMinutes || 0), 0),
  };

  return { tasks, stats, addTask, toggleTask, deleteTask, updateTask, toggleSubtask, clearCompleted };
}
