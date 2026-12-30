
const TASK_ID_KEY = "taskflow_last_task_number";

export function generateTaskId() {
  const lastNumber = Number(
    localStorage.getItem(TASK_ID_KEY) || 0
  );

  const nextNumber = lastNumber + 1;

  localStorage.setItem(TASK_ID_KEY, nextNumber.toString());

  return `TASK${String(nextNumber).padStart(3, "0")}`;
}
