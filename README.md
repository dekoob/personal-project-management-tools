# FlowBoard — Personal Project Hub

A beautiful, fully client-side project management tool built with React + Vite. Manage your personal, university, and work projects in one dashboard — no account, no backend, no data leaving your browser.

![FlowBoard](https://img.shields.io/badge/React-19-blue?logo=react) ![Vite](https://img.shields.io/badge/Vite-8-blueviolet?logo=vite) ![License](https://img.shields.io/badge/license-MIT-green)

---

## Features

- **Workspaces** — Separate views for Personal, University, and Work projects
- **Kanban board** — Drag-and-drop tasks across To Do / In Progress / Done columns
- **List view** — Filterable, sortable task table
- **Calendar view** — Due-date overview across all projects
- **Dashboard** — Stats, overdue alerts, and progress rings at a glance
- **100% offline** — All data stored in browser `localStorage`, nothing sent to any server

## Tech Stack

| Tool | Version |
|---|---|
| React | 19 |
| Vite | 8 |
| @dnd-kit | 6 / 10 |
| date-fns | 4 |
| lucide-react | latest |

## Getting Started

```bash
# Install dependencies
npm install

# Run the development server
npm run dev

# Build for production
npm run build
```

> **Tip:** To expose the dev server on your local network (e.g. for mobile testing), run:
> ```bash
> npm run dev -- --host
> ```

## Project Structure

```
src/
├── components/
│   ├── calendar/     # CalendarView
│   ├── dashboard/    # Dashboard overview
│   ├── layout/       # Sidebar, Header, BottomNav
│   ├── projects/     # ProjectList, ProjectModal
│   └── tasks/        # KanbanBoard, ListView, TaskCard, TaskModal
├── context/
│   └── AppContext.jsx # Global state (useReducer + localStorage)
├── hooks/
│   └── useLocalStorage.js
└── utils/
    ├── data.js        # Seed/demo data & constants
    └── helpers.js     # Date, colour, and ID utilities
```

## Data & Privacy

- All project and task data is stored exclusively in your browser's `localStorage`.
- No analytics, no telemetry, no external requests.
- Clearing your browser's site data will reset the app to demo data.

## License

MIT
