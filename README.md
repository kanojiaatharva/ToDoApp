
# Todoser — Todo App (React + Tailwind)

A modern Kanban-style Todo board inspired by the provided design. Built with **React (JSX)**, **Tailwind v3**, and **@hello-pangea/dnd** for drag & drop. Data persists to **localStorage** (no database).

![Board Preview](./preview.png)

## ✨ Features

- Kanban board with columns: **To Do**, **In Progress**, **Done** (Client Review removed)
- **Drag & Drop** between / within columns
- **Add / Edit / Delete** tasks via modal (title, description, tags, due date, column)
- **Navbar** with routing (`/board`, `/map`, `/timeline`, `/panel`) and an **Add To‑Do** button
- **Quick Filters** (search by text, filter by tag)
- **Calendar Sidebar** (next 7 days, click a day to filter board)
- **LocalStorage** persistence (no backend)
- **Footer** and responsive UI (Tailwind gradient theme)

## 🧰 Tech Stack

- React 18/19 (JSX, Create React App)
- Tailwind CSS **v3**
- `@hello-pangea/dnd` (React‑19 friendly fork of `react-beautiful-dnd`)
- `react-router-dom` for routing

## 🚀 Getting Started

```bash
# 1) Create app (skip if you already have it)
npx create-react-app todo-app
cd todo-app

# 2) Tailwind v3 (works best with CRA)
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p

# 3) Drag & Drop + Router
npm install @hello-pangea/dnd react-router-dom

# 4) Start
npm start
```

### Tailwind config (v3)

**tailwind.config.js**
```js
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: { extend: {} },
  plugins: [],
};
```

**postcss.config.js**
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
```

**src/index.css**
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## 📦 Project Structure

```
src/
  components/
    Board.jsx
    Column.jsx
    TaskCard.jsx
    TaskModal.jsx
    Navbar.jsx
    Sidebar.jsx
    CalendarSidebar.jsx
    Footer.jsx
  App.jsx
  index.js
public/
  tasks.json
```

## 🗂 Data Model (stored in localStorage)

```json
[
  {
    "id": "todo",
    "title": "To Do",
    "tasks": [
      {
        "id": "1",
        "title": "Sign in flow",
        "description": "Show email, password, recovery",
        "tags": ["UI"],
        "dueDate": "2025-08-22"  // always YYYY-MM-DD
      }
    ]
  },
  { "id": "inprogress", "title": "In Progress", "tasks": [] },
  { "id": "done", "title": "Done", "tasks": [] }
]
```

> On first load, the app reads `public/tasks.json`, removes **Client Review**, and saves the remainder into `localStorage`. Afterwards, the app only uses `localStorage`.

## 🧭 Routes

- `/board` – Kanban board + calendar
- `/map`, `/timeline`, `/panel` – placeholder pages (can be extended)
- `/` redirects to `/board`

## 🔎 Filters & Calendar

- **Search**: matches task `title` and `description`
- **Tag**: dropdown of all tags (case-insensitive)
- **Calendar**: shows next 7 days. Clicking a day filters tasks by `dueDate`.
- We compare **date-only strings (`YYYY-MM-DD`)** to avoid timezone bugs.

## 🧲 Drag & Drop

- Implemented with **@hello-pangea/dnd**
- Smooth movement: droppable containers use `flex flex-col gap-3` + `min-height`
- The board updates **immutably** and then persists to `localStorage`

## 📝 Editing Tasks

- Click a card to open the **Task Modal**
- Edit title, description, tags (comma-separated), due date, and destination column
- Delete is available when editing an existing task

## 💾 Persistence

- All changes are stored in `localStorage` under the key `kanbanData`
- To reset: open DevTools → Application → Local Storage → clear key `kanbanData`

## 🐛 Troubleshooting

**1) Tailwind error: “You’re trying to use tailwindcss as a PostCSS plugin”**  
Use **Tailwind v3** with CRA and set `postcss.config.js` to use `tailwindcss` plugin directly.

**2) DnD peer dependency error on React 19**  
Use `@hello-pangea/dnd` instead of `react-beautiful-dnd`.

**3) Calendar day doesn’t show new task with the same date**  
Store `dueDate` as **`YYYY-MM-DD`** strings and compare date-only keys. If you previously saved ISO strings, clear `localStorage` to migrate.

## 🧪 Scripts

```bash
npm start      # dev server
npm run build  # production build
npm test       # CRA tests
```

## 📄 License

MIT — use freely in your projects.

---

### Credits
Design reference provided by the user (screenshot). Built collaboratively.
