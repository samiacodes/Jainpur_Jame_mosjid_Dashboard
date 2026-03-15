import { useState } from "react";

const events = [
  { id: 1, day: "20", month: "Jun", title: "Jumu'ah Khutbah – Special", desc: "Weekly Friday prayer with special Khutbah on unity in Islam.", time: "12:30 PM", location: "Main Hall", category: "Prayer", attendees: 450, status: "Upcoming" },
  { id: 2, day: "22", month: "Jun", title: "Quran Recitation Competition", desc: "Annual Quran recitation competition for youth (ages 8–18).", time: "10:00 AM", location: "Hall B", category: "Education", attendees: 120, status: "Upcoming" },
  { id: 3, day: "25", month: "Jun", title: "Community Iftar Dinner", desc: "Community gathering for iftar dinner – all families welcome.", time: "06:00 PM", location: "Masjid Grounds", category: "Community", attendees: 300, status: "Upcoming" },
  { id: 4, day: "01", month: "Jul", title: "Islamic Finance Workshop", desc: "Learn about halal finance, interest-free banking, and Zakat.", time: "02:00 PM", location: "Conference Room", category: "Education", attendees: 60, status: "Upcoming" },
  { id: 5, day: "10", month: "Jun", title: "Blood Donation Drive", desc: "Join our community blood donation campaign.", time: "09:00 AM", location: "Masjid Courtyard", category: "Social", attendees: 85, status: "Completed" },
  { id: 6, day: "05", month: "Jun", title: "Tajweed Class Graduation", desc: "Graduation ceremony for Tajweed course batch 2025.", time: "11:00 AM", location: "Hall A", category: "Education", attendees: 200, status: "Completed" },
];

const categoryColors: Record<string, string> = {
  Prayer: "badge-green",
  Education: "badge-blue",
  Community: "badge-yellow",
  Social: "badge-purple",
};

export default function Events() {
  const [showModal, setShowModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("All");

  const filtered = events.filter((e) => filterStatus === "All" || e.status === filterStatus);

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text)" }}>📅 Events Management</h1>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>Manage masjid events, programs, and activities</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          ➕ Add Event
        </button>
      </div>

      {/* Event Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        <div className="stat-card blue">
          <div className="stat-icon blue">📅</div>
          <div className="stat-info"><h3>18</h3><p>Total Events</p></div>
        </div>
        <div className="stat-card green">
          <div className="stat-icon green">🟢</div>
          <div className="stat-info"><h3>12</h3><p>Upcoming</p></div>
        </div>
        <div className="stat-card gold">
          <div className="stat-icon gold">✅</div>
          <div className="stat-info"><h3>4</h3><p>Completed</p></div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon purple">👥</div>
          <div className="stat-info"><h3>2,450</h3><p>Total Attendees</p></div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: "flex", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
        {["All", "Upcoming", "Completed", "Cancelled"].map((s) => (
          <button
            key={s}
            className={`btn btn-sm ${filterStatus === s ? "btn-primary" : "btn-outline"}`}
            onClick={() => setFilterStatus(s)}
          >
            {s}
          </button>
        ))}
        <button className="btn btn-outline btn-sm" style={{ marginLeft: "auto" }}>🖨️ Export</button>
      </div>

      {/* Event Cards */}
      <div>
        {filtered.map((ev) => (
          <div key={ev.id} className="event-card">
            <div className="event-date-box" style={{ background: ev.status === "Completed" ? "#64748b" : "var(--green)" }}>
              <div className="event-date-day">{ev.day}</div>
              <div className="event-date-month">{ev.month}</div>
            </div>
            <div className="event-info" style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 4 }}>
                <h3>{ev.title}</h3>
                <div style={{ display: "flex", gap: 6 }}>
                  <span className={`badge ${categoryColors[ev.category] || "badge-gray"}`}>{ev.category}</span>
                  <span className={`badge ${ev.status === "Upcoming" ? "badge-green" : ev.status === "Completed" ? "badge-gray" : "badge-red"}`}>
                    {ev.status}
                  </span>
                </div>
              </div>
              <p>{ev.desc}</p>
              <div className="event-meta">
                <span className="event-meta-item">🕐 {ev.time}</span>
                <span className="event-meta-item">📍 {ev.location}</span>
                <span className="event-meta-item">👥 {ev.attendees} expected</span>
              </div>
              {ev.status === "Upcoming" && (
                <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                  <button className="btn btn-primary btn-sm">✏️ Edit</button>
                  <button className="btn btn-outline btn-sm">📋 Details</button>
                  <button className="btn btn-danger btn-sm">❌ Cancel</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Monthly Calendar View */}
      <div className="card mt-3">
        <div className="card-header">
          <span className="card-title">🗓️ June 2025 – Event Calendar</span>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn btn-outline btn-sm">◀ Prev</button>
            <button className="btn btn-outline btn-sm">Next ▶</button>
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 4, textAlign: "center" }}>
          {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d) => (
            <div key={d} style={{ padding: "8px 4px", fontWeight: 700, fontSize: 11, color: "var(--text-muted)" }}>{d}</div>
          ))}
          {[...Array(6)].map((_, i) => (
            <div key={`empty-${i}`} style={{ padding: "8px 4px", height: 48 }} />
          ))}
          {Array.from({ length: 30 }, (_, i) => i + 1).map((day) => {
            const hasEvent = events.some((e) => parseInt(e.day) === day && e.month === "Jun");
            return (
              <div
                key={day}
                style={{
                  padding: "6px 4px",
                  height: 48,
                  borderRadius: 8,
                  background: hasEvent ? (day === 20 ? "var(--green)" : "#dcfce7") : "transparent",
                  color: hasEvent && day === 20 ? "#fff" : "var(--text)",
                  fontWeight: hasEvent ? 700 : 400,
                  fontSize: 13,
                  cursor: hasEvent ? "pointer" : "default",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 2,
                  border: day === 15 ? "2px solid var(--green)" : "none",
                }}
              >
                {day}
                {hasEvent && (
                  <div style={{ width: 5, height: 5, borderRadius: "50%", background: day === 20 ? "#fff" : "var(--green)" }} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Event Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">➕ Add New Event</span>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Event Title *</label>
              <input type="text" className="form-control" placeholder="e.g. Islamic Knowledge Quiz" />
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <textarea className="form-control" rows={3} placeholder="Event details..." style={{ resize: "vertical" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input type="date" className="form-control" />
              </div>
              <div className="form-group">
                <label className="form-label">Time *</label>
                <input type="time" className="form-control" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Location</label>
              <input type="text" className="form-control" placeholder="e.g. Main Hall" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-control">
                  <option>Prayer</option>
                  <option>Education</option>
                  <option>Community</option>
                  <option>Social</option>
                  <option>Fundraising</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Expected Attendees</label>
                <input type="number" className="form-control" placeholder="0" min={0} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-primary w-full">💾 Save Event</button>
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
