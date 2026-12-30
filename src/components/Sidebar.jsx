
import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar() {

  // Navigation function
  const navigate = useNavigate();

  // Handle logout navigation
  const handleLogout = () => {

  // Remove login status from LocalStorage
  localStorage.removeItem("taskflow_loggedIn");

  // Navigate to Login page
  navigate("/login", { replace: true });

};

  return (
    <aside className="sidebar">

      {/* Sidebar Heading */}
      <div className="sidebar-heading">
        <p>WORKSPACE</p>
      </div>

      {/* Navigation Links */}
      <nav className="sidebar-nav">

        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <span className="sidebar-icon">▦</span>
          <span>Dashboard</span>
        </NavLink>

        <NavLink
          to="/tasks"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <span className="sidebar-icon">☑</span>
          <span>My Tasks</span>
        </NavLink>

      </nav>

      {/* Bottom Section */}
      <div className="sidebar-bottom">

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          <span className="sidebar-icon">↪</span>
          Logout
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
