
import { useState } from "react";

// Import the Task ID generator
import { generateTaskId } from "../utils/taskId";

function TaskForm({ onAddTask }) {

  // Store form information
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [status, setStatus] = useState("Pending");
  const [category, setCategory] = useState("Work");
  const [dueDate, setDueDate] = useState("");

  // Store validation error
  const [error, setError] = useState("");

  // Handle form submission
  const handleSubmit = (e) => {

    e.preventDefault();

    // Validate task title
    if (!title.trim()) {
      setError("Please enter a task title.");
      return;
    }

    // Create a new task object
    const newTask = {

      id: generateTaskId(),

      title: title.trim(),

      description: description.trim(),

      priority,

      status,

      category,

      dueDate,

      createdAt: new Date().toISOString(),

      updatedAt: null

    };

    // Send task to parent component
    onAddTask(newTask);

    // Clear form after submission
    setTitle("");
    setDescription("");
    setPriority("Medium");
    setStatus("Pending");
    setCategory("Work");
    setDueDate("");
    setError("");

  };

  return (

    <div className="task-form-container">

      <div className="task-form-header">

        <h2>Create New Task</h2>

        <p>Fill in the details below to create a task.</p>

      </div>

      <form onSubmit={handleSubmit}>

        <div className="form-group">

          <label htmlFor="task-title">
            Task Title *
          </label>

          <input
            id="task-title"
            type="text"
            placeholder="Enter your task title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              setError("");
            }}
          />

        </div>

        {error && (

          <p className="form-error">
            {error}
          </p>

        )}

        <div className="form-group">

          <label htmlFor="task-description">
            Description
          </label>

          <textarea
            id="task-description"
            placeholder="Describe what needs to be done..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />

        </div>

        <div className="form-row">

          <div className="form-group">

            <label htmlFor="task-priority">
              Priority
            </label>

            <select
              id="task-priority"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            >
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>

          </div>

          <div className="form-group">

            <label htmlFor="task-status">
              Status
            </label>

            <select
              id="task-status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
            </select>

          </div>

        </div>

        <div className="form-group">

          <label htmlFor="task-category">
            Category
          </label>

          <select
            id="task-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="Work">Work</option>
            <option value="Personal">Personal</option>
            <option value="Study">Study</option>
            <option value="Projects">Projects</option>
          </select>

        </div>

        <div className="form-group">

          <label htmlFor="task-due-date">
            Due Date
          </label>

          <input
            id="task-due-date"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />

        </div>

        <button
          type="submit"
          className="save-task-button"
        >
          + Add Task
        </button>

      </form>

    </div>

  );

}

export default TaskForm;
