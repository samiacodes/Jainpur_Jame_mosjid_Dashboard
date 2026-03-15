import { useState } from "react";

const announcements = [
  {
    id: 1,
    type: "urgent",
    title: "🚨 Emergency Announcement – Water Shortage",
    body: "Due to a water supply issue, ablution facilities will be limited tomorrow (Friday). Please perform wudu at home before coming for Jumu'ah prayer. We apologize for the inconvenience.",
    author: "Admin",
    time: "Today, 10:30 AM",
    views: 342,
    pinned: true,
  },
  {
    id: 2,
    type: "event",
    title: "🎉 Quran Recitation Competition – June 22, 2025",
    body: "We are pleased to announce the annual Quran Recitation Competition. All children aged 8–18 are welcome to participate. Registration is open at the masjid office until June 20.",
    author: "Events Committee",
    time: "Yesterday, 2:00 PM",
    views: 215,
    pinned: false,
  },
  {
    id: 3,
    type: "info",
    title: "📋 Ramadan 2025 – Prayer Schedule Update",
    body: "The Tarawih prayer schedule for Ramadan 2025 has been updated. Please check the prayer times board or visit our website for the full schedule. Suhoor & Iftar times are also posted.",
    author: "Imam Ibrahim",
    time: "2 days ago",
    views: 580,
    pinned: true,
  },
  {
    id: 4,
    type: "",
    title: "📚 New Islamic Classes Starting July 2025",
    body: "We are launching new Islamic education classes for adults and children starting July 2025. Topics include Fiqh, Arabic, Hadith, and Tajweed. Register at the office or call us.",
    author: "Education Dept.",
    time: "3 days ago",
    views: 180,
    pinned: false,
  },
  {
    id: 5,
    type: "info",
    title: "💰 Zakat Ul-Fitr Collection Open",
    body: "Zakat ul-Fitr collection has started. The Nisab for this year is PKR 320 per head. Donations can be submitted at the masjid office or via bank transfer. Last date: June 28.",
    author: "Finance Committee",
    time: "4 days ago",
    views: 423,
    pinned: false,
  },
];

export default function Announcements() {
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");

  const filtered = announcements.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.body.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text)" }}>📢 Announcements</h1>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>Manage and publish community announcements</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          ➕ New Announcement
        </button>
      </div>

      {/* Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        <div className="stat-card blue">
          <div className="stat-icon blue">📢</div>
          <div className="stat-info"><h3>7</h3><p>Active Announcements</p></div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon red">🚨</div>
          <div className="stat-info"><h3>1</h3><p>Urgent Alerts</p></div>
        </div>
        <div className="stat-card gold">
          <div className="stat-icon gold">📌</div>
          <div className="stat-info"><h3>2</h3><p>Pinned</p></div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon green">👁️</div>
          <div className="stat-info"><h3>1,740</h3><p>Total Views</p></div>
        </div>
      </div>

      {/* Search */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        <div className="search-input-wrap" style={{ flex: 1, minWidth: 220 }}>
          <span className="search-icon">🔍</span>
          <input
            placeholder="Search announcements..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select className="form-control" style={{ width: "auto" }}>
          <option>All Types</option>
          <option>Urgent</option>
          <option>Info</option>
          <option>Event</option>
        </select>
        <button className="btn btn-outline btn-sm">🖨️ Export</button>
      </div>

      {/* Announcement Cards */}
      {filtered.map((a) => (
        <div key={a.id} className={`announcement-card ${a.type}`}>
          <div className="announcement-header">
            <div style={{ display: "flex", alignItems: "center", gap: 8, flex: 1, flexWrap: "wrap" }}>
              {a.pinned && (
                <span style={{ fontSize: 14 }} title="Pinned">📌</span>
              )}
              <span className="announcement-title">{a.title}</span>
            </div>
            <div style={{ display: "flex", gap: 6, flexShrink: 0 }}>
              {a.type === "urgent" && <span className="badge badge-red">Urgent</span>}
              {a.type === "event" && <span className="badge badge-yellow">Event</span>}
              {a.type === "info" && <span className="badge badge-blue">Info</span>}
              {!a.type && <span className="badge badge-green">General</span>}
            </div>
          </div>
          <p className="announcement-body">{a.body}</p>
          <div className="announcement-footer">
            <span className="announcement-author">
              👤 {a.author} &nbsp;•&nbsp; 🕐 {a.time} &nbsp;•&nbsp; 👁️ {a.views} views
            </span>
            <div style={{ display: "flex", gap: 6 }}>
              <button className="btn btn-outline btn-sm">✏️ Edit</button>
              <button className="btn btn-danger btn-sm">🗑️</button>
            </div>
          </div>
        </div>
      ))}

      {filtered.length === 0 && (
        <div className="card" style={{ textAlign: "center", padding: 40 }}>
          <div style={{ fontSize: 40, marginBottom: 12 }}>📭</div>
          <h3 style={{ color: "var(--text-muted)" }}>No announcements found</h3>
        </div>
      )}

      {/* Add Announcement Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">📢 New Announcement</span>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Title *</label>
              <input type="text" className="form-control" placeholder="Announcement title..." />
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <select className="form-control">
                <option value="">General</option>
                <option value="urgent">Urgent</option>
                <option value="info">Info</option>
                <option value="event">Event</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Message *</label>
              <textarea className="form-control" rows={5} placeholder="Write your announcement here..." style={{ resize: "vertical" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Publish Date</label>
                <input type="date" className="form-control" defaultValue="2025-06-15" />
              </div>
              <div className="form-group">
                <label className="form-label">Expiry Date</label>
                <input type="date" className="form-control" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Target Audience</label>
              <select className="form-control">
                <option>All Members</option>
                <option>Men</option>
                <option>Women</option>
                <option>Youth</option>
                <option>Committee</option>
              </select>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <label className="toggle">
                <input type="checkbox" />
                <span className="toggle-slider" />
              </label>
              <span className="text-sm">📌 Pin this announcement</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <label className="toggle">
                <input type="checkbox" defaultChecked />
                <span className="toggle-slider" />
              </label>
              <span className="text-sm">📱 Send SMS notification</span>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-primary w-full">📤 Publish</button>
              <button className="btn btn-outline w-full">📝 Save Draft</button>
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
