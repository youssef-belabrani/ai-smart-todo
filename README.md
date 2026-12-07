# ✦ AI Smart Todo — Full-Stack Application

A beautiful, AI-powered to-do list application with real-time Claude AI integration. Features intelligent task analysis, automated scheduling, and an interactive AI chat assistant.

---

## 🚀 Features

- **AI Task Analysis** — Paste any task and Claude instantly assigns priority, category, time estimate, subtasks, and tags
- **AI Day Planner** — Generate a full schedule optimized for your energy and priorities
- **AI Chat Assistant** — Talk to your productivity coach in natural language
- **Smart Filtering** — Filter by status, priority, or search across all tasks
- **Subtask Tracking** — Break tasks down with progress bars
- **Persistent Storage** — All tasks saved to localStorage automatically
- **Beautiful Dark UI** — Modern glass-morphism design with smooth animations

---

## 📁 Project Structure

```
ai-todo-app/
├── public/
│   └── index.html              # HTML template
├── src/
│   ├── components/
│   │   ├── Header.jsx          # App header with date/greeting
│   │   ├── StatsBar.jsx        # Statistics dashboard
│   │   ├── AddTaskForm.jsx     # AI-powered task input
│   │   ├── TaskList.jsx        # Task list with filters
│   │   ├── TaskCard.jsx        # Individual task card
│   │   ├── AIChat.jsx          # AI chat sidebar
│   │   └── DayPlanner.jsx      # AI scheduling panel
│   ├── hooks/
│   │   └── useTasks.js         # Task state management hook
│   ├── utils/
│   │   ├── api.js              # Backend API calls
│   │   └── helpers.js          # Utility functions
│   ├── styles/
│   │   └── globals.css         # Global styles & CSS variables
│   ├── App.jsx                 # Root component
│   └── index.js                # React entry point
├── server.js                   # Express backend (Anthropic API)
├── server-package.json         # Backend dependencies
├── package.json                # Frontend dependencies
├── .env.example                # Environment variables template
└── README.md                   # This file
```

---

## ⚙️ Setup Instructions

### 1. Prerequisites

- **Node.js** v18 or higher ([download](https://nodejs.org))
- **Anthropic API Key** ([get one here](https://console.anthropic.com))
- **VS Code** (recommended)

### 2. Clone / Download

Open the project folder in VS Code:
```bash
code ai-todo-app
```

### 3. Setup Environment Variables

```bash
cp .env.example .env
```

Edit `.env` and add your Anthropic API key:
```
ANTHROPIC_API_KEY=sk-ant-...your-key-here...
```

### 4. Install Backend Dependencies

```bash
# Rename server-package.json to package.json for the backend
# Or install these directly:
npm install express cors dotenv @anthropic-ai/sdk nodemon
```

### 5. Install Frontend Dependencies

```bash
npm install
```

### 6. Run the Application

You need **two terminals**:

**Terminal 1 — Backend server:**
```bash
node server.js
# Server starts at http://localhost:3001
```

**Terminal 2 — React frontend:**
```bash
npm start
# App opens at http://localhost:3000
```

---

## 🎯 How to Use

### Adding a Task with AI
1. Type any task in the input bar (e.g., "Prepare presentation for Monday meeting")
2. Click **✦ Add Task** — AI analyzes it in ~2 seconds
3. Review the AI analysis: priority, subtasks, time estimate, schedule
4. Click **✓ Add to List** to confirm

### AI Chat
- Click the **✦ AI Chat** tab in the right panel
- Ask anything: "What should I do first today?", "Help me focus", etc.
- Use quick suggestion buttons for common questions

### Day Planner
- Click **🗓 Day Plan** tab
- Click **✦ Generate Plan** — AI creates a timed schedule
- See which task AI marked as your ⭐ focus item

### Task Management
- ✅ Click the checkbox to complete a task
- ▼ Expand subtasks and tick them individually
- 🔍 Search by title, tag, or category
- Filter by All / Pending / Completed / Priority level

---

## 🔧 Customization

### Change the AI model
In `server.js`, find `model: "claude-sonnet-4-20250514"` and swap it.

### Add new categories
In `src/utils/helpers.js`, edit `CATEGORY_ICONS` and `CATEGORY_COLORS`.

### Change the color theme
In `src/styles/globals.css`, edit the CSS variables in `:root`.

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, CSS Variables |
| Backend | Node.js, Express |
| AI | Anthropic Claude API |
| Storage | localStorage (browser) |
| Fonts | DM Serif Display + DM Sans |

---

## 📝 Notes

- The app works **offline** (without the backend) but AI features will be disabled
- All data is stored locally in your browser — no database needed
- The AI responses cost Anthropic API credits (very small per task)

---

Made with ✦ and Claude AI
