
// API URL containing sample todo records
const API_URL = "https://jsonplaceholder.typicode.com/todos";

// Function to fetch sample todos from the API
export async function fetchTodos() {

  // Send a GET request to the API
  const response = await fetch(API_URL);

  // Check whether the API request was successful
  if (!response.ok) {
    throw new Error("Failed to fetch sample tasks");
  }

  // Convert the response into JavaScript data
  const data = await response.json();

  // Return the received todo records
  return data;
}
