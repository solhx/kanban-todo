# 🎯 Kanban Todo Board

A modern, responsive Kanban-style task management application built with React, featuring drag-and-drop functionality, real-time search, and infinite scroll.

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=flat-square&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.0.0-646CFF?style=flat-square&logo=vite)
![Material UI](https://img.shields.io/badge/MUI-5.15.0-007FFF?style=flat-square&logo=mui)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## ✨ Features

- **📋 4 Columns** — Backlog, In Progress, Review, Done
- **✏️ CRUD Operations** — Create, Read, Update, and Delete tasks
- **🖱️ Drag & Drop** — Move tasks between columns seamlessly
- **📜 Infinite Scroll** — Load more tasks as you scroll
- **🔍 Real-time Search** — Filter tasks by title or description with highlighted matches
- **💾 Data Caching** — React Query with 5-minute stale time and optimistic updates
- **📱 Responsive Design** — Works on desktop and mobile
- **🎨 Modern UI** — Built with Material UI components

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Frontend Framework | React 18 |
| Build Tool | Vite 5 |
| UI Library | Material UI (MUI) 5 |
| State Management | Zustand |
| Server State | TanStack React Query |
| Drag & Drop | @hello-pangea/dnd |
| HTTP Client | Axios |
| Mock API | JSON Server |

---

## 📁 Project Structure

```
kanban-todo/
├── public/
├── src/
│   ├── components/
│   │   ├── KanbanBoard.jsx         # Main board container
│   │   ├── Column.jsx              # Individual column component
│   │   ├── TaskCard.jsx            # Draggable task card
│   │   ├── TaskDialog.jsx          # Create/Edit task modal
│   │   ├── DeleteConfirmDialog.jsx # Delete confirmation dialog
│   │   └── SearchBar.jsx           # Search input component
│   ├── hooks/
│   │   └── useTasks.js             # React Query hooks
│   ├── services/
│   │   └── api.js                  # Axios API configuration
│   ├── store/
│   │   └── useTaskStore.js         # Zustand store
│   ├── utils/
│   │   └── debounce.js             # Utility functions
│   ├── App.jsx                     # Root component
│   ├── App.css                     # Global styles
│   └── main.jsx                    # Entry point
├── db.json                         # Mock database
├── .env                            # Environment variables
├── .env.example                    # Environment template
├── .gitignore
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ or 20+
- npm or yarn

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/yourusername/kanban-todo.git
cd kanban-todo
```

**2. Install dependencies**

```bash
npm install
```

**3. Set up environment variables**

```bash
cp .env.example .env
```

Edit the `.env` file:

```env
VITE_API_BASE_URL=http://localhost:4000
VITE_APP_NAME=Kanban Todo
VITE_TASKS_PER_PAGE=5
```

**4. Start the mock API server** (Terminal 1)

```bash
npx json-server --watch db.json --port 4000
```

**5. Start the development server** (Terminal 2)

```bash
npm run dev
```

**6. Open your browser**

```
http://localhost:5173
```

### Run Both Servers Concurrently

```bash
npm run start
```

---

## 📜 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run server` | Start JSON Server (mock API) |
| `npm run start` | Run both dev server and API concurrently |
| `npm run lint` | Run ESLint |
| `npm run test` | Run unit tests |
| `npm run test:coverage` | Run tests with coverage report |

---

## 🔧 Environment Variables

| Variable | Description | Default |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API URL | `http://localhost:4000` |
| `VITE_APP_NAME` | Application name | `Kanban Todo` |
| `VITE_TASKS_PER_PAGE` | Tasks per page (pagination) | `5` |

> ⚠️ **Note:** In Vite, environment variables must be prefixed with `VITE_` to be exposed to the client.

---

## 📡 API Endpoints

The app uses JSON Server as a mock REST API:

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/tasks` | Get all tasks |
| `GET` | `/tasks?column=backlog` | Get tasks by column |
| `GET` | `/tasks?q=search` | Search tasks |
| `GET` | `/tasks?_page=1&_limit=5` | Paginated tasks |
| `POST` | `/tasks` | Create a new task |
| `PATCH` | `/tasks/:id` | Update a task |
| `DELETE` | `/tasks/:id` | Delete a task |

### Task Schema

```json
{
  "id": 1,
  "title": "Task title",
  "description": "Task description",
  "column": "backlog | in_progress | review | done",
  "createdAt": "2024-01-15T10:00:00Z"
}
```

---

## 🎯 Usage

**Creating a Task** — Click the "Add Task" button, fill in the title and description, select a column, and click "Create Task".

**Editing a Task** — Hover over a task card, click the ✏️ icon, modify the details, and click "Save Changes".

**Deleting a Task** — Hover over a task card, click the 🗑️ icon, and confirm deletion.

**Moving Tasks (Drag & Drop)** — Click and hold the drag handle (⋮⋮), drag the task to another column, and release to drop.

**Searching Tasks** — Type in the search bar; results filter in real-time with matching text highlighted.

---

## 🏗️ Architecture

### State Management

- **Zustand** — UI state (dialogs, search query, selected task)
- **React Query** — Server state (tasks data, caching, mutations)

### Caching Strategy

- Stale Time: 5 minutes
- Cache Time: 10 minutes
- Refetch on Window Focus: Disabled
- Optimistic Updates: Enabled for mutations

---

## 🚢 Deployment

**Vercel**

```bash
npm install -g vercel
vercel
```

**Netlify**

```bash
npm run build
# Drag and drop the dist/ folder to Netlify
```

**Docker**

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request



## 👨‍💻 Author

**Your Name**
- GitHub: [@Hossam Hassan](https://github.com/solhx)
- LinkedIn: [Hossam Hassan](https://www.linkedin.com/in/hossam-hassan-132055244/)

---

## 🙏 Acknowledgments

- [React](https://react.dev/)
- [Vite](https://vitejs.dev/)
- [Material UI](https://mui.com/)
- [TanStack Query](https://tanstack.com/query)
- [Zustand](https://zustand-demo.pmnd.rs/)
- [@hello-pangea/dnd](https://github.com/hello-pangea/dnd)
- [JSON Server](https://github.com/typicode/json-server)

---

*Made with Hossam and ☕*