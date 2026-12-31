# TaskFlow – Task Management Application

TaskFlow is a React-based task management application designed to help users organise, track and manage their daily tasks through a simple and user-friendly interface.

The application provides task creation, editing, deletion, searching, filtering, sorting and dashboard analytics. It uses browser LocalStorage to persist personal task data.

## Live Demo

**Live Website:** https://task-flow-sigma-vert-22.vercel.app/

**GitHub Repository:** https://github.com/aditirai-07/TaskFlow

## Features

- **Demo Authentication:** Login and logout functionality with protected routes.
- **Dashboard:** Overview of total, pending, in-progress and completed tasks.
- **Task Management:** Create, view, edit and delete tasks.
- **Task Details:** View task ID, title, description, priority, status and dates.
- **Search:** Search tasks by title.
- **Filtering:** Filter tasks by status, priority and category.
- **Sorting:** Sort tasks by newest, oldest and due date.
- **Status Management:** Update task status directly from the task list.
- **LocalStorage:** Save personal tasks in the browser so they remain available after refreshing.
- **API Integration:** Fetch sample tasks from JSONPlaceholder separately from personal tasks.
- **Responsive Design:** Interface designed for desktop, tablet and mobile screens.

## Technologies Used

- React
- JavaScript
- Vite
- React Router DOM
- CSS
- Browser LocalStorage
- Fetch API
- JSONPlaceholder REST API
- Git and GitHub
- Vercel

## Demo Login Credentials

Use the following credentials to access the application:

| Field | Credentials |
|---|---|
| Email | demo@example.com |
| Password | Demo@123 |

**Note:** This is demo authentication for the project. It is not a production-grade authentication system.

## API Integration

TaskFlow integrates with the JSONPlaceholder public API to retrieve sample todo records.

**API Endpoint:** https://jsonplaceholder.typicode.com/todos

Sample API tasks are displayed separately from the user's personal tasks.

## Local Setup and Installation

Follow these steps to run the project on your computer.

### 1. Clone the repository

```bash
git clone https://github.com/aditirai-07/TaskFlow.git
```

### 2. Navigate to the project directory

```bash
cd TaskFlow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### 5. Create a production build

```bash
npm run build
```

### 6. Preview the production build locally

```bash
npm run preview
```

## Project Structure

```text
src/
├── assets/
├── components/
│   ├── DashboardCard.jsx
│   ├── Navbar.jsx
│   ├── Sidebar.jsx
│   ├── TaskForm.jsx
│   ├── TaskTable.jsx
│   └── ProtectedRoute.jsx
├── pages/
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── TaskDetails.jsx
│   └── TaskList.jsx
├── services/
│   ├── api.js
│   └── TaskContext.jsx
├── utils/
│   ├── storage.js
│   └── taskId.js
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

## Data Storage

TaskFlow uses browser LocalStorage to store personal task information and demo login status.

Personal tasks remain available in the same browser after refreshing the application. Clearing browser storage may remove saved task data.

## Deployment

The application is deployed using Vercel and connected to the GitHub repository for deployment updates.

**Live Application:** https://task-flow-sigma-vert-22.vercel.app/

---

**TaskFlow – Organise your work. Manage your tasks. Stay productive.**

## Application Screenshots

### 1. Login Page
![TaskFlow Login](public/screenshots/login.png)

### 2. Dashboard
![TaskFlow Dashboard](public/screenshots/dashboard.png)

### 3. My Tasks
![TaskFlow My Tasks](public/screenshots/my-tasks.png)

### 4. Task Details
![TaskFlow Task Details](public/screenshots/task-details.png)
