
import { useEffect, useState } from "react";
import { fetchTodos } from "../services/api";

function ApiTodos() {

  // Store sample tasks received from the API
  const [apiTodos, setApiTodos] = useState([]);

  // Track whether the API is loading
  const [loading, setLoading] = useState(true);

  // Store any error received during the API request
  const [error, setError] = useState("");

  // Fetch sample tasks when the component first loads
  useEffect(() => {

    async function loadTodos() {

      try {

        setLoading(true);
        setError("");

        // Call the API service and wait for its response
        const data = await fetchTodos();

        // Store only the first 10 sample tasks
        setApiTodos(data.slice(0, 10));

      } catch (err) {

        // Display an error if the API request fails
        setError(err.message);

      } finally {

        // Stop the loading indicator
        setLoading(false);

      }

    }

    loadTodos();

  }, []);

  return (

    <section className="recent-tasks api-todos">

      <h2>Sample Tasks from JSONPlaceholder</h2>

      <p>
        These are sample tasks fetched from an external API.
        They are separate from your personal tasks.
      </p>

      {loading ? (

        <p>Loading sample tasks...</p>

      ) : error ? (

        <p>Unable to load sample tasks: {error}</p>

      ) : apiTodos.length === 0 ? (

        <p>No sample tasks available.</p>

      ) : (

        <ul>

          {apiTodos.map((todo) => (

            <li key={todo.id}>

              <strong>{todo.title}</strong>

              <p>
                Status: {todo.completed ? "Completed" : "Pending"}
              </p>

            </li>

          ))}

        </ul>

      )}

    </section>

  );

}

export default ApiTodos;
