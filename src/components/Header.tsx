import { Page } from "../App";

interface HeaderProps {
  activePage: Page;
  setSidebarOpen: (v: boolean) => void;
  currentTime: Date;
}

const pageTitles: Record<Page, { title: string; subtitle: string }> = {
  dashboard: { title: "Dashboard", subtitle: "Welcome back! Here's what's happening today." },
  prayer: { title: "Prayer Times", subtitle: "Manage and display daily prayer schedules." },
  members: { title: "Members", subtitle: "Manage masjid members and congregants." },
  finance: { title: "Finance", subtitle: "Track donations, expenses, and financial reports." },
  events: { title: "Events", subtitle: "Manage Islamic events, programs, and activities." },
  announcements: { title: "Announcements", subtitle: "Post and manage community announcements." },
  settings: { title: "Settings", subtitle: "Configure masjid system preferences." },
};

export default function Header({ activePage, setSidebarOpen, currentTime }: HeaderProps) {
  const { title, subtitle } = pageTitles[activePage];

  const formatTime = (d: Date) =>
    d.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  return (
    <header className="header">
      <button className="header-menu-btn" onClick={() => setSidebarOpen(true)}>
        ☰
      </button>
      <div className="header-title">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="header-right">
        <div className="header-clock">🕐 {formatTime(currentTime)}</div>
        <div className="header-icon-btn" title="Notifications">
          🔔
          <span className="header-notif-dot" />
        </div>
        <div className="header-icon-btn" title="Messages">💬</div>
        <div className="header-avatar" title="Admin">A</div>
      </div>
    </header>
  );
}
