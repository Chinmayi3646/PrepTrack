
import "./TopBar.css";

function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar-title">
        <h2>Dashboard</h2>
        <p>Track your placement journey</p>
      </div>

      <div className="topbar-actions">
        <div className="topbar-search">
          <span>⌕</span>
          <input type="text" placeholder="Search..." />
        </div>

        <button className="notification-button" aria-label="Notifications">
          ♧
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile">
          <div className="user-avatar">S</div>
          <div className="user-info">
            <strong>Student</strong>
            <span>Placement Seeker</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default TopBar;
