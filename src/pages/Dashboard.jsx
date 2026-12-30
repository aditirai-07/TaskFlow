
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";

import { useTasks } from "../services/TaskContext";

import "./Dashboard.css";

function Dashboard() {

  // Get tasks and the shared Navbar search query
  const { tasks, searchQuery } = useTasks();

  // Search tasks by title (case-insensitive and partial match)
  const filteredTasks = tasks.filter((task) =>
    (task.title || "")
      .toLowerCase()
      .includes(searchQuery.trim().toLowerCase())
  );

  // Calculate statistics using ALL tasks
  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const inProgressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  // Calculate completion percentage
  const completionPercentage = totalTasks === 0
    ? 0
    : Math.round((completedTasks / totalTasks) * 100);

  // Get today's date in YYYY-MM-DD format
  const now = new Date();

  const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");

  // Find overdue tasks from the matching tasks
  const overdueTasks = filteredTasks.filter(
    (task) =>
      task.dueDate &&
      task.dueDate < today &&
      task.status !== "Completed"
  );

  // Show the three most recently added matching tasks
  const recentTasks = filteredTasks.slice(0, 3);

  return (
    <div className="dashboard-layout">

      <Navbar />

      <div className="dashboard-body">

        <Sidebar />

        <main className="dashboard-content">

          <h1>Dashboard</h1>

          <button
            type="button"
            className="add-task-button"
            onClick={() => window.location.href = "/tasks"}
          >
            + Add Task
          </button>

          {/* Dashboard statistics */}
          <div className="dashboard-cards">

            <DashboardCard
              title="Total Tasks"
              count={totalTasks}
              description="All tasks in workspace"
              icon="▦"
              color="blue"
            />

            <DashboardCard
              title="Pending Tasks"
              count={pendingTasks}
              description="Waiting to be started"
              icon="◷"
              color="orange"
            />

            <DashboardCard
              title="In Progress"
              count={inProgressTasks}
              description="Currently being worked on"
              icon="↻"
              color="purple"
            />

            <DashboardCard
              title="Completed Tasks"
              count={completedTasks}
              description="Successfully completed"
              icon="✓"
              color="green"
            />

          </div>

          {/* Task completion progress */}
          <section className="dashboard-panel progress-panel">

            <div className="panel-heading">
              <div>
                <h2>Overall Progress</h2>
                <p>Track how much of your work is completed.</p>
              </div>

              <span className="progress-percentage">
                {completionPercentage}%
              </span>
            </div>

            <div
              className="progress-track"
              role="progressbar"
              aria-valuenow={completionPercentage}
              aria-valuemin="0"
              aria-valuemax="100"
              aria-label="Task completion progress"
            >
              <div
                className="progress-fill"
                style={{ width: `${completionPercentage}%` }}
              ></div>
            </div>

            <p className="progress-caption">
              {completedTasks} of {totalTasks} tasks completed
            </p>

          </section>

          {/* Overdue tasks section */}
          <section className="dashboard-panel overdue-panel">

            <div className="panel-heading">
              <div>
                <h2>Overdue Tasks</h2>
                <p>Tasks past their due date that are not completed.</p>
              </div>

              <span className="overdue-count">
                {overdueTasks.length}
              </span>
            </div>

            {overdueTasks.length === 0 ? (

              <p className="empty-tasks">
                {searchQuery.trim()
                  ? "No matching overdue tasks found."
                  : "No overdue tasks. Great work!"}
              </p>

            ) : (

              <ul className="overdue-list">

                {overdueTasks.map((task) => (

                  <li key={task.id}>
                    <span>{task.title}</span>
                    <span className="overdue-date">
                      Due: {task.dueDate}
                    </span>
                  </li>

                ))}

              </ul>

            )}

          </section>

          {/* Recent tasks section */}
          <section className="recent-tasks">

            <h2>Recent Tasks</h2>

            {recentTasks.length === 0 ? (

              <p className="empty-tasks">
                {searchQuery.trim()
                  ? "No matching tasks found."
                  : "No tasks available. Start by adding a task!"}
              </p>

            ) : (

              <div className="recent-tasks-table-container">

                <table className="recent-tasks-table">

                  <thead>
                    <tr>
                      <th>Task</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Due Date</th>
                    </tr>
                  </thead>

                  <tbody>

                    {recentTasks.map((task) => (

                      <tr key={task.id}>

                        <td className="recent-task-title">
                          {task.title}
                        </td>

                        <td>
                          <span
                            className={`priority-badge priority-${(task.priority || "medium").toLowerCase()}`}
                          >
                            {task.priority || "Medium"}
                          </span>
                        </td>

                        <td>
                          <span
                            className={`status-badge ${
                              task.status === "Completed"
                                ? "status-completed"
                                : task.status === "In Progress"
                                ? "status-progress"
                                : "status-pending"
                            }`}
                          >
                            {task.status}
                          </span>
                        </td>

                        <td>
                          {task.dueDate || "Not specified"}
                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </section>

        </main>

      </div>

    </div>
  );
}

export default Dashboard;
