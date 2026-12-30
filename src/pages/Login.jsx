
import { useState } from "react";


import "./Login.css";


function Login() {
    // Check whether the user is already logged in
  const isLoggedIn = localStorage.getItem("taskflow_loggedIn");

  // Redirect logged-in users to Dashboard
  if (isLoggedIn === "true") {
    return <Navigate to="/dashboard" replace />;
  }

  // Store email entered by the user
  const [email, setEmail] = useState("");

  // Store password entered by the user
  const [password, setPassword] = useState("");

  // Store login error message
  const [error, setError] = useState("");


  // Get navigation function from React Router
  const navigate = useNavigate();


  // Handle login form submission
  const handleLogin = (e) => {

    // Prevent browser from refreshing the page
    e.preventDefault();


    // Check whether email and password are empty
    if (!email.trim() || !password.trim()) {

      setError("Please enter both email and password.");

      return;
    }


    // Check email format
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {

      setError("Please enter a valid email address.");

      return;
    }


    // Check demo login credentials
    if (
      email.trim().toLowerCase() === "demo@example.com" &&
      password === "Demo@123"
    ) {

      // Clear any previous error
      setError("");

      // Save login status in LocalStorage
      localStorage.setItem("taskflow_loggedIn", "true");

      // Navigate to Dashboard
      navigate("/dashboard");

    } else {

      // Display error for incorrect credentials
      setError("Invalid email or password.");

    }

  };


  return (

    <div className="login-container">

      {/* Login Card */}
      <div className="login-box">


        {/* Brand and Heading */}
        <div className="login-header">

          <div className="login-logo">
            T
          </div>

          <h1>TaskFlow</h1>

          <p>
            Welcome back!
          </p>

          <span>
            Sign in to continue to your workspace.
          </span>

        </div>


        {/* Login Form */}
        <form onSubmit={handleLogin}>

          {/* Email Field */}
          <div className="login-form-group">

            <label htmlFor="email">
              Email Address
            </label>

            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setError("");
              }}
              autoComplete="username"
            />

          </div>


          {/* Password Field */}
          <div className="login-form-group">

            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              autoComplete="current-password"
            />

          </div>


          {/* Display Error Message */}
          {error && (

            <p className="error-message" role="alert">
              {error}
            </p>

          )}


          {/* Login Button */}
          <button
            type="submit"
            className="login-button"
          >
            Sign In
          </button>

        </form>


        {/* Demo Information */}
        <div className="demo-text">

          <p>Demo access available</p>

          <span>
            Use your demo account credentials to sign in.
          </span>

        </div>


        {/* Footer */}
        <div className="login-footer">
          TaskFlow – Task Management Workspace
        </div>

      </div>

    </div>

  );

}


export default Login;
