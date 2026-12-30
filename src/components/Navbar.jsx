
import { useTasks } from "../services/TaskContext";
import "./Navbar.css";

function Navbar() {

  // Get the shared search state from TaskContext
  const { searchQuery, setSearchQuery } = useTasks();

  return (
    <header className="navbar">

      {/* Left section: Application branding */}
      <div className="navbar-brand">
        <div className="navbar-logo">T</div>
        <h2>TaskFlow</h2>
      </div>

      {/* Middle section: Search bar */}
      <div className="navbar-search">
        <span className="search-icon">⌕</span>

        <input
           type="text"
           id="navbar-search"
           name="navbar-search"
           placeholder="Search anything..."
           aria-label="Search"
           value={searchQuery}
           onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Right section: Notifications and profile */}
      <div className="navbar-actions">

        <div className="notification-icon" aria-label="Notifications">
          ♧
          <span className="notification-dot"></span>
        </div>

        <div className="navbar-user">
          <div className="user-avatar">D</div>

          <div className="user-info">
            <span className="user-name">User</span>
            <span className="user-role">Workspace Member</span>
          </div>
        </div>

      </div>

    </header>
  );
}

export default Navbar;
