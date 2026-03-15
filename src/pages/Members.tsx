import { useState } from "react";

const allMembers = [
  { id: 1, name: "Ibrahim Siddiq", role: "Imam", email: "ibrahim@masjid.com", phone: "+92-300-1234567", joined: "Jan 2024", donations: 25000, status: "Active", color: "#1a7c52" },
  { id: 2, name: "Ahmed Ali", role: "Regular Member", email: "ahmed@gmail.com", phone: "+92-301-2345678", joined: "Feb 2024", donations: 12000, status: "Active", color: "#3b82f6" },
  { id: 3, name: "Fatima Zahra", role: "Women's Committee", email: "fatima@gmail.com", phone: "+92-302-3456789", joined: "Mar 2024", donations: 8500, status: "Active", color: "#8b5cf6" },
  { id: 4, name: "Umar Khan", role: "Youth Leader", email: "umar@gmail.com", phone: "+92-303-4567890", joined: "Apr 2024", donations: 5000, status: "Active", color: "#f59e0b" },
  { id: 5, name: "Khadijah Bibi", role: "Regular Member", email: "khadijah@gmail.com", phone: "+92-304-5678901", joined: "May 2024", donations: 3200, status: "Inactive", color: "#ef4444" },
  { id: 6, name: "Yusuf Malik", role: "Trustee", email: "yusuf@gmail.com", phone: "+92-305-6789012", joined: "Jun 2024", donations: 50000, status: "Active", color: "#06b6d4" },
  { id: 7, name: "Zainab Noor", role: "Teacher", email: "zainab@gmail.com", phone: "+92-306-7890123", joined: "Jul 2024", donations: 7000, status: "Active", color: "#84cc16" },
  { id: 8, name: "Hassan Raza", role: "Volunteer", email: "hassan@gmail.com", phone: "+92-307-8901234", joined: "Aug 2024", donations: 2000, status: "Pending", color: "#d946ef" },
];

export default function Members() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);

  const filtered = allMembers.filter((m) => {
    const matchSearch =
      m.name.toLowerCase().includes(search.toLowerCase()) ||
      m.role.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "All" || m.status === filter;
    return matchSearch && matchFilter;
  });

  return (
    <div>
      <div className="page-header flex items-center justify-between" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div>
          <h1>👥 Members Management</h1>
          <p>Manage masjid members, roles, and contributions</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          ＋ Add Member
        </button>
      </div>

      {/* Member Stats */}
      <div className="stats-grid" style={{ gridTemplateColumns: "repeat(4,1fr)" }}>
        <div className="stat-card green">
          <div className="stat-icon green">👥</div>
          <div className="stat-info"><h3>1,248</h3><p>Total Members</p></div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon blue">✅</div>
          <div className="stat-info"><h3>1,120</h3><p>Active Members</p></div>
        </div>
        <div className="stat-card gold">
          <div className="stat-icon gold">⏳</div>
          <div className="stat-info"><h3>85</h3><p>Pending Approval</p></div>
        </div>
        <div className="stat-card red">
          <div className="stat-icon red">❌</div>
          <div className="stat-info"><h3>43</h3><p>Inactive</p></div>
        </div>
      </div>

      {/* Filters + Search */}
      <div className="card mb-4">
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          <div className="search-input-wrap" style={{ flex: 1, minWidth: 200 }}>
            <span className="search-icon">🔍</span>
            <input
              placeholder="Search by name or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          {["All", "Active", "Inactive", "Pending"].map((f) => (
            <button
              key={f}
              className={`btn ${filter === f ? "btn-primary" : "btn-outline"} btn-sm`}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
          <button className="btn btn-outline btn-sm">🖨️ Export</button>
        </div>
      </div>

      {/* Members Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">👤 Member List ({filtered.length})</span>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Member</th>
                <th>Role</th>
                <th>Contact</th>
                <th>Joined</th>
                <th>Donations</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => (
                <tr key={m.id}>
                  <td className="text-muted text-sm">{m.id}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="member-avatar" style={{ background: m.color }}>{m.name.charAt(0)}</div>
                      <div>
                        <div className="font-bold" style={{ fontSize: 13 }}>{m.name}</div>
                        <div className="text-xs text-muted">{m.email}</div>
                      </div>
                    </div>
                  </td>
                  <td><span className="badge badge-blue" style={{ fontSize: 10 }}>{m.role}</span></td>
                  <td className="text-xs text-muted">{m.phone}</td>
                  <td className="text-sm">{m.joined}</td>
                  <td>
                    <span className="font-bold" style={{ color: "#16a34a", fontSize: 13 }}>
                      PKR {m.donations.toLocaleString()}
                    </span>
                  </td>
                  <td>
                    <span className={`badge ${m.status === "Active" ? "badge-green" : m.status === "Pending" ? "badge-yellow" : "badge-gray"}`}>
                      {m.status}
                    </span>
                  </td>
                  <td>
                    <div className="flex gap-2">
                      <button className="btn btn-outline btn-sm">✏️</button>
                      <button className="btn btn-danger btn-sm">🗑️</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal: Add Member */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">➕ Add New Member</span>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input type="text" className="form-control" placeholder="e.g. Muhammad Bilal" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Phone</label>
                <input type="tel" className="form-control" placeholder="+92-300-..." />
              </div>
              <div className="form-group">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" placeholder="email@..." />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Role</label>
              <select className="form-control">
                <option>Regular Member</option>
                <option>Imam</option>
                <option>Trustee</option>
                <option>Youth Leader</option>
                <option>Women's Committee</option>
                <option>Teacher</option>
                <option>Volunteer</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Address</label>
              <input type="text" className="form-control" placeholder="Street, City, Country" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Date of Birth</label>
                <input type="date" className="form-control" />
              </div>
              <div className="form-group">
                <label className="form-label">Gender</label>
                <select className="form-control">
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea className="form-control" rows={3} placeholder="Any additional notes..." style={{ resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-primary w-full">✅ Save Member</button>
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
