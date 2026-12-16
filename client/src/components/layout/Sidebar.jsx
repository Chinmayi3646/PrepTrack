
import "./Sidebar.css";

const menuItems = [
  { icon: "▦", label: "Dashboard", active: true, path: "/" },
  { icon: "▤", label: "Applications", path: "/applications" },
  { icon: "▣", label: "Companies", path: "/companies" },
  { icon: "▧", label: "Interviews", path: "/interviews" },
  { icon: "✧", label: "Preparation", path: "/preparation" },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">P</div>
        <h2>PrepTrack</h2>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <a
            key={item.label}
            href={item.path}
            className={`sidebar-link ${item.active ? "active" : ""}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <p>Stay focused. Get placed.</p>
        <span>© 2026 PrepTrack</span>
      </div>
    </aside>
  );
}

export default Sidebar;
