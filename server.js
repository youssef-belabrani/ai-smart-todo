// server.js — Express backend to securely call Anthropic API
const express = require("express");
const cors = require("cors");
const { Messages } = require("@anthropic-ai/sdk");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const apiKey = process.env.ANTHROPIC_API_KEY;
const hasValidKey = apiKey && !apiKey.includes("placeholder");
const messagesClient = hasValidKey ? new Messages({ apiKey }) : null;

const extractText = (response) => {
  if (!response) return "";
  if (typeof response === "string") return response;
  if (response.completion) return response.completion;
  if (response?.content?.[0]?.text) return response.content[0].text;
  if (response?.output?.[0]?.content?.[0]?.text) return response.output[0].content[0].text;
  if (response?.text) return response.text;
  return JSON.stringify(response);
};

const buildTaskAnalysis = (task) => ({
  priority: "medium",
  category: "work",
  estimatedMinutes: 30,
  subtasks: ["Break it down", "Execute", "Review"],
  tags: ["important", "project"],
  motivationalNote: "You've got this! Breaking it into steps makes it manageable.",
  scheduleSuggestion: "afternoon",
});

const buildDayPlan = (tasks) => {
  const pending = tasks.filter((t) => !t.completed);
  const priorityOrder = { high: 0, medium: 1, low: 2 };
  const sorted = [...pending].sort((a, b) => {
    const priorityDiff = (priorityOrder[a.priority] ?? 1) - (priorityOrder[b.priority] ?? 1);
    if (priorityDiff !== 0) return priorityDiff;
    if (a.deadline && b.deadline) return new Date(a.deadline) - new Date(b.deadline);
    return (a.estimatedMinutes || 0) - (b.estimatedMinutes || 0);
  });

  const plan = sorted.slice(0, 6).map((task, index) => ({
    taskId: task.id,
    timeSlot: `${9 + index * 2}:00 ${index >= 3 ? "PM" : "AM"}`,
    reason: `${task.priority ?? "medium"} priority • ${task.estimatedMinutes ?? 30} min`,
  }));

  return {
    plan,
    totalHours: Math.max(1, Math.round(sorted.reduce((sum, t) => sum + (t.estimatedMinutes || 0), 0) / 60)),
    advice: "Start with your highest-priority pending items, then move to quick wins.",
    focusTask: sorted[0]?.id || null,
  };
};

const buildChatReply = (message, tasks) => {
  const importantTasks = tasks.filter((task) => task.priority === "high" && !task.completed).slice(0, 3);
  const base = importantTasks.length
    ? `Your most important tasks are: ${importantTasks.map((task) => task.title).join(", ")}. `
    : "You have a solid list of active tasks. ";
  const replies = [
    `${base}I'd recommend tackling the highest priority items first and keeping breaks short.`,
    `${base}Focus on one task at a time, especially those with higher priority and shorter estimated time.`,
    `${base}A good strategy is to start with your most urgent work and follow it with a small momentum task.`,
    "Keep a strong pace—complete one priority task, then revisit the next in your plan.",
    "Your task list looks manageable; keep the focus on what moves the needle today.",
  ];
  return replies[Math.floor(Math.random() * replies.length)];
};

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", version: "1.0" });
});

// Fallback mock responses for demo purposes
const mockAnalysis = {
  priority: "medium",
  category: "work",
  estimatedMinutes: 45,
  subtasks: ["Break it down", "Execute", "Review"],
  tags: ["important", "project"],
  motivationalNote: "You've got this! Breaking it into steps makes it manageable.",
  scheduleSuggestion: "afternoon",
};

const mockPlan = {
  plan: [
    { taskId: "1", timeSlot: "9:00 AM", reason: "Start with high-priority item" },
    { taskId: "2", timeSlot: "11:00 AM", reason: "Medium priority task" },
    { taskId: "3", timeSlot: "1:00 PM", reason: "After lunch break" },
  ],
  totalHours: 4,
  advice: "Focus on one task at a time, take short breaks every hour.",
  focusTask: "1",
};

// ─── AI: Analyze a task and return priority + subtasks + tags ───────────────
app.post("/api/analyze-task", async (req, res) => {
  const { task, existingTasks } = req.body;
  try {
    if (!messagesClient) {
      console.warn("No valid API key, using fallback analysis response.");
      return res.json(buildTaskAnalysis(task));
    }

    const response = await messagesClient.create({
      model: "claude-sonnet-4.1",
      messages: [
        {
          role: "user",
          content: `You are a smart productivity assistant. Analyze this task and return ONLY valid JSON (no markdown, no explanation).\n\nTask: "${task}"\nExisting tasks count: ${existingTasks?.length || 0}\n\nReturn this exact JSON structure:\n{\n  "priority": "high|medium|low",\n  "category": "work|personal|health|learning|finance|social|other",\n  "estimatedMinutes": <number>,\n  "subtasks": ["subtask 1", "subtask 2"],\n  "tags": ["tag1", "tag2"],\n  "motivationalNote": "short motivational sentence",\n  "scheduleSuggestion": "morning|afternoon|evening|anytime"\n}`,
        },
      ],
      max_tokens: 800,
    });

    const text = extractText(response).trim();
    const parsed = text ? JSON.parse(text) : buildTaskAnalysis(task);
    res.json(parsed);
  } catch (err) {
    console.error("AI analyze error:", err?.message || err);
    res.json(buildTaskAnalysis(task));
  }
});

// ─── AI: Smart daily plan from all tasks ────────────────────────────────────
app.post("/api/plan-day", async (req, res) => {
  const { tasks } = req.body;
  try {
    if (!messagesClient) {
      console.warn("No valid API key, using fallback plan generation.");
      return res.json(buildDayPlan(tasks));
    }

    const response = await messagesClient.create({
      model: "claude-sonnet-4.1",
      messages: [
        {
          role: "user",
          content: `You are a smart productivity coach. Create a daily plan from these tasks and return ONLY valid JSON.\n\nTasks: ${JSON.stringify(
            tasks
              .filter((t) => !t.completed)
              .map((t) => ({
                id: t.id,
                title: t.title,
                priority: t.priority,
                estimatedMinutes: t.estimatedMinutes,
                deadline: t.deadline || null,
              }))
          )}\n\nReturn:\n{\n  "plan": [\n    { "taskId": "id", "timeSlot": "9:00 AM", "reason": "why this time" }\n  ],\n  "totalHours": <number>,\n  "advice": "one-line productivity advice",\n  "focusTask": "id of the most important task"\n}`,
        },
      ],
      max_tokens: 1000,
    });

    const text = extractText(response).trim();
    const parsed = text ? JSON.parse(text) : buildDayPlan(tasks);
    res.json(parsed);
  } catch (err) {
    console.error("AI plan error:", err?.message || err);
    res.json(buildDayPlan(tasks));
  }
});

// ─── AI: Chat assistant ──────────────────────────────────────────────────────
app.post("/api/chat", async (req, res) => {
  const { message, tasks } = req.body;
  try {
    if (!messagesClient) {
      console.warn("No valid API key, using fallback chat response.");
      return res.json({ reply: buildChatReply(message, tasks) });
    }

    const response = await messagesClient.create({
      model: "claude-sonnet-4.1",
      messages: [
        {
          role: "system",
          content: `You are a friendly AI productivity assistant embedded in a to-do app. Be concise, encouraging, and practical. Current tasks: ${JSON.stringify(
            tasks?.slice(0, 10)?.map((t) => ({ title: t.title, priority: t.priority, completed: t.completed }))
          )}`,
        },
        { role: "user", content: message },
      ],
      max_tokens: 500,
    });

    const reply = extractText(response) || buildChatReply(message, tasks);
    res.json({ reply });
  } catch (err) {
    console.error("Chat error:", err?.message || err);
    res.json({ reply: buildChatReply(message, tasks) });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 AI Todo Server running on port ${PORT}`);
  if (!hasValidKey) {
    console.log("⚠️  No valid Anthropic API key detected. Using mock AI responses for demo.");
  } else {
    console.log("✅ Anthropic API key detected. Using real AI responses.");
  }
});
