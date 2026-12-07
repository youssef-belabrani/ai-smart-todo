# AI Todo App — Project Overview

---

## 1. Introduction
- **AI Todo App**: A smart productivity tool that helps users manage tasks, plan their day, and get AI-powered advice.
- Built with **React** (frontend) and **Express** (backend).
- Integrates with Anthropic AI (Claude) for task analysis, planning, and chat.

---

## 2. Key Features
- **Add Task**: Instantly analyzes and categorizes new tasks with AI.
- **AI Chat**: Conversational assistant for productivity tips and motivation.
- **Day Planner**: Generates a daily schedule based on your tasks.
- **Task List**: Filter, search, sort, and manage tasks with subtasks and priorities.
- **Local Persistence**: Tasks are saved in your browser (localStorage).

---

## 3. Architecture
- **Frontend**: React (Create React App), modern UI, component-based.
- **Backend**: Express.js, REST API, Anthropic AI SDK integration.
- **API Endpoints**:
  - `/api/analyze-task`: Analyze and enrich a task
  - `/api/plan-day`: Generate a daily plan
  - `/api/chat`: AI chat assistant
- **Fallbacks**: If no AI key, uses smart mock responses.

---

## 4. User Flow
1. **Add a Task**: User enters a task → AI analyzes → Task is saved and categorized.
2. **Chat with AI**: User asks for advice → AI responds based on current tasks.
3. **Generate Plan**: User clicks 'Generate Plan' → AI creates a schedule for the day.

---

## 5. Code Highlights
- **React Hooks**: Custom `useTasks` for state and persistence.
- **API Layer**: `src/utils/api.js` handles all backend calls and fallbacks.
- **Express Routes**: Clean separation for health, analysis, planning, and chat.
- **UI/UX**: Modern, dark-themed, responsive design with toasts and loading states.

---

## 6. Extensibility
- Add authentication for multi-user support.
- Integrate calendar APIs for real scheduling.
- Enhance AI prompts for richer advice.

---

## 7. Demo
- Add, complete, and delete tasks.
- Chat with the AI assistant.
- Generate a daily plan and follow the schedule.

---

## 8. Conclusion
- **AI Todo App** streamlines productivity with smart automation and a beautiful interface.
- Open source and ready for further enhancements!
