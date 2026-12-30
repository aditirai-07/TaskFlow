
const STORAGE_KEY = "taskflow_tasks";
const TASK_ID_KEY = "taskflow_last_task_number";

export function getTasks() {
  try {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (!savedTasks) {
      return [];
    }

    const tasks = JSON.parse(savedTasks);

    if (!Array.isArray(tasks)) {
      return [];
    }

    // Find the highest existing TASK number.
    let lastNumber = Number(localStorage.getItem(TASK_ID_KEY) || 0);

    tasks.forEach((task) => {
      if (typeof task.id === "string" && /^TASK\d+$/.test(task.id)) {
        const number = Number(task.id.replace("TASK", ""));
        lastNumber = Math.max(lastNumber, number);
      }
    });

    // Give old tasks new IDs.
    let updated = false;

    const migratedTasks = tasks.map((task) => {
      const hasValidId =
        typeof task.id === "string" && /^TASK\d+$/.test(task.id);

      if (hasValidId) {
        return task;
      }

      lastNumber++;

      updated = true;

      return {
        ...task,
        id: `TASK${String(lastNumber).padStart(3, "0")}`
      };
    });

    // Save the updated counter and migrated tasks.
    localStorage.setItem(TASK_ID_KEY, String(lastNumber));

    if (updated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(migratedTasks));
    }

    return migratedTasks;

  } catch (error) {
    console.error("Error loading tasks:", error);
    return [];
  }
}

export function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Error saving tasks:", error);
  }
}

export function removeTasks() {
  localStorage.removeItem(STORAGE_KEY);
}
