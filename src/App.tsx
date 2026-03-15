import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./pages/Dashboard";
import PrayerTimes from "./pages/PrayerTimes";
import Members from "./pages/Members";
import Finance from "./pages/Finance";
import Events from "./pages/Events";
import Announcements from "./pages/Announcements";
import Settings from "./pages/Settings";

export type Page =
  | "dashboard"
  | "prayer"
  | "members"
  | "finance"
  | "events"
  | "announcements"
  | "settings";

export function App() {
  const [activePage, setActivePage] = useState<Page>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard currentTime={currentTime} />;
      case "prayer":
        return <PrayerTimes />;
      case "members":
        return <Members />;
      case "finance":
        return <Finance />;
      case "events":
        return <Events />;
      case "announcements":
        return <Announcements />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard currentTime={currentTime} />;
    }
  };

  return (
    <div className="app-container">
      <Sidebar
        activePage={activePage}
        setActivePage={(p: Page) => {
          setActivePage(p);
          setSidebarOpen(false);
        }}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}
      <div className="main-content">
        <Header
          activePage={activePage}
          setSidebarOpen={setSidebarOpen}
          currentTime={currentTime}
        />
        <div className="page-content">{renderPage()}</div>
      </div>
    </div>
  );
}
