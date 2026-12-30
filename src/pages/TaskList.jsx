
import { useState, useEffect } from "react";
import ApiTodos from "../components/ApiTodos";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import TaskForm from "../components/TaskForm";

import { useTasks } from "../services/TaskContext";

import "./Dashboard.css";
import "./TaskList.css";

function TaskList() {

  const { tasks, setTasks, searchQuery } = useTasks();

  const [selectedTask, setSelectedTask] = useState(null);
  const [editingTask, setEditingTask] = useState(null);
  const [notification, setNotification] = useState("");

  // Hide notification after 3 seconds
  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(() => {
      setNotification("");
    }, 3000);

    return () => clearTimeout(timer);
  }, [notification]);


  // Filter states
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [selectedPriority, setSelectedPriority] = useState("All");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Sorting state
  const [sortBy, setSortBy] = useState("newest");


  // RESET FILTERS

  const resetFilters = () => {
    setSelectedStatus("All");
    setSelectedPriority("All");
    setSelectedCategory("All");
    setSortBy("newest");

    setNotification("All filters have been reset!");
  };


  // FILTER TASKS

  const filteredTasks = tasks.filter((task) => {

    const matchesSearch = (task.title || "")
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesStatus =
      selectedStatus === "All" ||
      task.status === selectedStatus;

    const matchesPriority =
      selectedPriority === "All" ||
      task.priority === selectedPriority;

    const matchesCategory =
      selectedCategory === "All" ||
      (task.category || "Uncategorized") === selectedCategory;

    return (
      matchesSearch &&
      matchesStatus &&
      matchesPriority &&
      matchesCategory
    );

  });


  // STEP 8.19: SORT TASKS

  const sortedTasks = [...filteredTasks].sort((a, b) => {

    // Newest First
    if (sortBy === "newest") {

      const dateA = a.createdAt
        ? new Date(a.createdAt).getTime()
        : 0;

      const dateB = b.createdAt
        ? new Date(b.createdAt).getTime()
        : 0;

      return dateB - dateA;
    }


    // Oldest First
    if (sortBy === "oldest") {

      const dateA = a.createdAt
        ? new Date(a.createdAt).getTime()
        : 0;

      const dateB = b.createdAt
        ? new Date(b.createdAt).getTime()
        : 0;

      return dateA - dateB;
    }


    // Due Date Ascending
    if (sortBy === "dueDateAsc") {

      if (!a.dueDate && !b.dueDate) return 0;
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;

      return a.dueDate.localeCompare(b.dueDate);
    }

    return 0;

  });


  // CREATE TASK

  const addTask = (newTask) => {

    setTasks((previousTasks) => [
      newTask,
      ...previousTasks
    ]);

    setNotification("Task created successfully!");

  };


  // UPDATE TASK

  const updateTask = (e) => {

    e.preventDefault();

    if (!editingTask.title.trim()) {
      alert("Task title cannot be empty");
      return;
    }

    const updatedTask = {
      ...editingTask,
      title: editingTask.title.trim(),
      description: (editingTask.description || "").trim(),
      category: editingTask.category || "Work",
      updatedAt: new Date().toISOString()
    };

    const updatedTasks = tasks.map((task) => {

      if (task.id === updatedTask.id) {
        return updatedTask;
      }

      return task;

    });

    setTasks(updatedTasks);
    setSelectedTask(updatedTask);
    setEditingTask(null);

    setNotification("Task updated successfully!");

  };


  // DIRECT STATUS UPDATE

  const updateTaskStatus = (taskId, newStatus) => {

    const updatedAt = new Date().toISOString();

    setTasks((previousTasks) =>
      previousTasks.map((task) => {

        if (task.id === taskId) {
          return {
            ...task,
            status: newStatus,
            updatedAt: updatedAt
          };
        }

        return task;

      })
    );

    setSelectedTask((previousTask) => {

      if (previousTask?.id === taskId) {
        return {
          ...previousTask,
          status: newStatus,
          updatedAt: updatedAt
        };
      }

      return previousTask;

    });

    setNotification("Task status updated successfully!");

  };


  // DELETE TASK

  const deleteTask = (taskId) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) {
      return;
    }

    setTasks((previousTasks) =>
      previousTasks.filter((task) => task.id !== taskId)
    );

    if (selectedTask?.id === taskId) {
      setSelectedTask(null);
    }

    if (editingTask?.id === taskId) {
      setEditingTask(null);
    }

    setNotification("Task deleted successfully!");

  };


  // FORMAT DATE

  const formatDate = (date) => {

    if (!date) {
      return "Not available";
    }

    return new Date(date).toLocaleString();

  };


  return (

    <div className="dashboard-layout">

      <Navbar />

      <div className="dashboard-body">

        <Sidebar />

        <main className="dashboard-content">

          <h1>My Tasks</h1>


          {/* SUCCESS NOTIFICATION */}

          {notification && (
            <div className="success-notification">
              {notification}
            </div>
          )}


          {/* CREATE TASK */}

          <TaskForm onAddTask={addTask} />

          <ApiTodos />


          {/* FILTER AND SORT CONTROLS */}

          <div className="task-controls">

            <div className="filter-group">

              <label htmlFor="status-filter">
                Filter by Status
              </label>

              <select
                id="status-filter"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

            </div>


            <div className="filter-group">

              <label htmlFor="priority-filter">
                Filter by Priority
              </label>

              <select
                id="priority-filter"
                value={selectedPriority}
                onChange={(e) => setSelectedPriority(e.target.value)}
              >
                <option value="All">All Priorities</option>
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>

            </div>


            <div className="filter-group">

              <label htmlFor="category-filter">
                Filter by Category
              </label>

              <select
                id="category-filter"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="All">All Categories</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Study">Study</option>
                <option value="Projects">Projects</option>
                <option value="Uncategorized">Uncategorized</option>
              </select>

            </div>


            {/* UPDATED SORTING DROPDOWN */}

            <div className="filter-group">

              <label htmlFor="sort-tasks">
                Sort Tasks
              </label>

              <select
                id="sort-tasks"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="dueDateAsc">Due Date Ascending</option>
              </select>

            </div>


            {/* RESET FILTERS BUTTON */}

            <button
              type="button"
              className="reset-filters-button"
              onClick={resetFilters}
            >
              Reset Filters
            </button>

          </div>


          {/* TASK TABLE */}

          <div className="task-list-section">

            <div className="task-list-header">

              <div>
                <h2>All Tasks</h2>
                <p>View and manage all your tasks</p>
              </div>

              <span className="task-count">
                {sortedTasks.length} Tasks
              </span>

            </div>


            {sortedTasks.length === 0 ? (

              <div className="empty-task-list">
                <h3>No Tasks Found</h3>
                <p>No tasks match your search or filters.</p>
              </div>

            ) : (

              <div className="task-table-container">

                <table className="task-table">

                  <thead>
                    <tr>
                      <th>Task ID</th>
                      <th>Task Title</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Category</th>
                      <th>Due Date</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>

                    {sortedTasks.map((task) => (

                      <tr key={task.id}>

                        <td className="task-id">
                          {task.id}
                        </td>

                        <td className="task-title-cell">
                          <strong>{task.title}</strong>
                          <p>{task.description || "No description"}</p>
                        </td>

                        <td>
                          <span
                            className={`priority-badge priority-${(task.priority || "medium").toLowerCase()}`}
                          >
                            {task.priority || "Not specified"}
                          </span>
                        </td>

                        <td>
                          <select
                            className="task-status-select"
                            value={task.status || "Pending"}
                            onChange={(e) =>
                              updateTaskStatus(task.id, e.target.value)
                            }
                            aria-label={`Change status for ${task.title}`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Completed">Completed</option>
                          </select>
                        </td>

                        <td>
                          {task.category || "Uncategorized"}
                        </td>

                        <td>
                          {task.dueDate || "Not specified"}
                        </td>

                        <td>

                          <div className="task-table-actions">

                            <button
                              type="button"
                              className="view-task-button"
                              onClick={() => {
                                setSelectedTask(task);
                                setEditingTask(null);
                              }}
                            >
                              View
                            </button>

                            <button
                              type="button"
                              className="edit-task-button"
                              onClick={() => {
                                setEditingTask({
                                  ...task,
                                  category: task.category || "Work"
                                });
                                setSelectedTask(null);
                              }}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="delete-task-button"
                              onClick={() => deleteTask(task.id)}
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>

                    ))}

                  </tbody>

                </table>

              </div>

            )}

          </div>


          {/* EDIT TASK FORM */}

          {editingTask && (

            <div className="task-details">

              <h2>Edit Task</h2>

              <form onSubmit={updateTask}>

                <label>Task Title</label>

                <input
                  type="text"
                  value={editingTask.title}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      title: e.target.value
                    })
                  }
                  required
                />


                <label>Description</label>

                <textarea
                  value={editingTask.description || ""}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      description: e.target.value
                    })
                  }
                />


                <label>Priority</label>

                <select
                  value={editingTask.priority}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      priority: e.target.value
                    })
                  }
                >
                  <option value="Low">Low</option>
                  <option value="Medium">Medium</option>
                  <option value="High">High</option>
                </select>


                <label>Status</label>

                <select
                  value={editingTask.status}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      status: e.target.value
                    })
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                </select>


                <label>Category</label>

                <select
                  value={editingTask.category || "Work"}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      category: e.target.value
                    })
                  }
                >
                  <option value="Work">Work</option>
                  <option value="Personal">Personal</option>
                  <option value="Study">Study</option>
                  <option value="Projects">Projects</option>
                </select>


                <label>Due Date</label>

                <input
                  type="date"
                  value={editingTask.dueDate || ""}
                  onChange={(e) =>
                    setEditingTask({
                      ...editingTask,
                      dueDate: e.target.value
                    })
                  }
                />


                <button type="submit">
                  Save Changes
                </button>

                <button
                  type="button"
                  onClick={() => setEditingTask(null)}
                >
                  Cancel
                </button>

              </form>

            </div>

          )}


          {/* TASK DETAILS */}

          {selectedTask && (

            <div className="task-details">

              <h2>Task Details</h2>

              <p>
                <strong>Task ID:</strong>{" "}
                {selectedTask.id}
              </p>

              <p>
                <strong>Title:</strong>{" "}
                {selectedTask.title}
              </p>

              <p>
                <strong>Description:</strong>{" "}
                {selectedTask.description || "No description"}
              </p>

              <p>
                <strong>Priority:</strong>{" "}
                {selectedTask.priority || "Not specified"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {selectedTask.status || "Not specified"}
              </p>

              <p>
                <strong>Category:</strong>{" "}
                {selectedTask.category || "Uncategorized"}
              </p>

              <p>
                <strong>Due Date:</strong>{" "}
                {selectedTask.dueDate || "Not specified"}
              </p>

              <p>
                <strong>Created Date:</strong>{" "}
                {formatDate(selectedTask.createdAt)}
              </p>

              <p>
                <strong>Last Updated Date:</strong>{" "}
                {selectedTask.updatedAt
                  ? formatDate(selectedTask.updatedAt)
                  : "Not updated yet"}
              </p>

              <button
                type="button"
                onClick={() => setSelectedTask(null)}
                className="close-details-button"
              >
                Close Details
              </button>

            </div>

          )}

        </main>

      </div>

    </div>

  );

}

export default TaskList;
