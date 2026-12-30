import { Navigate } from "react-router-dom";

function ProtectedRoute({ children }) {

  // Check whether the user is logged in
  const isLoggedIn = localStorage.getItem("taskflow_loggedIn");

  // If the user is not logged in, redirect to Login
  if (isLoggedIn !== "true") {
    return <Navigate to="/login" replace />;
  }

  // If logged in, display the requested page
  return children;
}

export default ProtectedRoute;