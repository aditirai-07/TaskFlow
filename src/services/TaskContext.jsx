
import { createContext, useContext, useState, useEffect } from "react";

import { getTasks, saveTasks } from "../utils/storage";

// Create a shared context
const TaskContext = createContext();

// Provider component
export function TaskProvider({ children }) {

  // Load tasks using the reusable getTasks function
  const [tasks, setTasks] = useState(() => getTasks());

  // Save tasks whenever they change
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);

  // Store the text entered in the search bar
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <TaskContext.Provider
      value={{
        tasks,
        setTasks,
        searchQuery,
        setSearchQuery
      }}
    >
      {children}
    </TaskContext.Provider>
  );
}

// Custom hook to access shared task data
export function useTasks() {
  return useContext(TaskContext);
}
