import { Page } from "../App";

interface SidebarProps {
  activePage: Page;
  setActivePage: (p: Page) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
}

const navItems = [
  { id: "dashboard", icon: "🏠", label: "Dashboard" },
  { id: "prayer", icon: "🕌", label: "Prayer Times" },
  { id: "members", icon: "👥", label: "Members" },
  { id: "finance", icon: "💰", label: "Finance" },
  { id: "events", icon: "📅", label: "Events" },
  { id: "announcements", icon: "📢", label: "Announcements", badge: "3" },
];

const reportItems = [
  { id: "settings", icon: "⚙️", label: "Settings" },
];

export default function Sidebar({ activePage, setActivePage, sidebarOpen }: SidebarProps) {
  return (
    <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">🕌</div>
        <div className="sidebar-logo-text">
          <h2>Masjid System</h2>
          <p>Management Dashboard</p>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="sidebar-nav">
        <div className="sidebar-section-label">Main Menu</div>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id as Page)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </button>
        ))}

        <div className="sidebar-section-label">System</div>
        {reportItems.map((item) => (
          <button
            key={item.id}
            className={`nav-item ${activePage === item.id ? "active" : ""}`}
            onClick={() => setActivePage(item.id as Page)}
          >
            <span className="nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="sidebar-footer">
        <div className="sidebar-footer-user">
          <div className="sidebar-footer-avatar">A</div>
          <div className="sidebar-footer-info">
            <h4>Admin User</h4>
            <p>Super Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
