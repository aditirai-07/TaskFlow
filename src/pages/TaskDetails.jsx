
import { useParams, useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import { useTasks } from "../services/TaskContext";

import "./Dashboard.css";
import "./TaskList.css";

function TaskDetails() {

  // Get the task ID from the URL
  const { id } = useParams();

  // Get all tasks from shared TaskContext
  const { tasks } = useTasks();

  // Used to navigate to another page
  const navigate = useNavigate();

  // Find the task matching the URL ID
  const task = tasks.find(
    (item) => String(item.id) === String(id)
  );

  // Format date for display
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

          <h1>Task Details</h1>

          {!task ? (

            <div className="task-details">

              <h2>Task Not Found</h2>

              <p>
                The requested task could not be found.
              </p>

              <button
                type="button"
                onClick={() => navigate("/tasks")}
                className="close-details-button"
              >
                Back to Tasks
              </button>

            </div>

          ) : (

            <div className="task-details">

              <h2>{task.title}</h2>

              <p>
                <strong>Task ID:</strong>{" "}
                {task.id}
              </p>

              <p>
                <strong>Title:</strong>{" "}
                {task.title}
              </p>

              <p>
                <strong>Description:</strong>{" "}
                {task.description || "No description"}
              </p>

              <p>
                <strong>Priority:</strong>{" "}
                {task.priority || "Not specified"}
              </p>

              <p>
                <strong>Status:</strong>{" "}
                {task.status || "Not specified"}
              </p>

              <p>
                <strong>Category:</strong>{" "}
                {task.category || "Uncategorized"}
              </p>

              <p>
                <strong>Due Date:</strong>{" "}
                {task.dueDate || "Not specified"}
              </p>

              <p>
                <strong>Created Date:</strong>{" "}
                {formatDate(task.createdAt)}
              </p>

              <p>
                <strong>Last Updated Date:</strong>{" "}
                {formatDate(task.updatedAt)}
              </p>

              <button
                type="button"
                onClick={() => navigate("/tasks")}
                className="close-details-button"
              >
                Back to Tasks
              </button>

            </div>

          )}

        </main>

      </div>

    </div>

  );

}

export default TaskDetails;
