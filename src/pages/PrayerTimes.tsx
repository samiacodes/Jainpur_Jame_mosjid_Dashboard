import { useState } from "react";

const prayers = [
  { name: "Fajr", icon: "🌙", adhan: "05:12", iqama: "05:22", active: false },
  { name: "Dhuhr", icon: "☀️", adhan: "12:28", iqama: "12:38", active: false },
  { name: "Asr", icon: "🌤️", adhan: "15:48", iqama: "16:00", active: true },
  { name: "Maghrib", icon: "🌅", adhan: "18:22", iqama: "18:27", active: false },
  { name: "Isha", icon: "🌃", adhan: "19:45", iqama: "20:00", active: false },
];

const weeklySchedule = [
  { day: "Sunday", fajr: "05:10", dhuhr: "12:28", asr: "15:46", maghrib: "18:20", isha: "19:43", jumah: "-" },
  { day: "Monday", fajr: "05:11", dhuhr: "12:28", asr: "15:47", maghrib: "18:21", isha: "19:44", jumah: "-" },
  { day: "Tuesday", fajr: "05:11", dhuhr: "12:28", asr: "15:47", maghrib: "18:21", isha: "19:44", jumah: "-" },
  { day: "Wednesday", fajr: "05:12", dhuhr: "12:28", asr: "15:48", maghrib: "18:22", isha: "19:45", jumah: "-" },
  { day: "Thursday", fajr: "05:12", dhuhr: "12:28", asr: "15:48", maghrib: "18:22", isha: "19:45", jumah: "-" },
  { day: "Friday", fajr: "05:13", dhuhr: "12:28", asr: "15:49", maghrib: "18:23", isha: "19:46", jumah: "13:00" },
  { day: "Saturday", fajr: "05:13", dhuhr: "12:29", asr: "15:49", maghrib: "18:23", isha: "19:46", jumah: "-" },
];

const imams = [
  { name: "Sheikh Ibrahim", role: "Head Imam", days: "Mon - Fri", prayer: "All Prayers" },
  { name: "Maulana Hassan", role: "Deputy Imam", days: "Sat - Sun", prayer: "All Prayers" },
  { name: "Qari Abdullah", role: "Jumu'ah Imam", days: "Friday Only", prayer: "Jumu'ah" },
  { name: "Ustaz Yusuf", role: "Fajr Imam", days: "Daily", prayer: "Fajr" },
];

export default function PrayerTimes() {
  const [selectedMonth, setSelectedMonth] = useState("June 2025");

  return (
    <div>
      <div className="page-header">
        <h1>🕌 Prayer Times Management</h1>
        <p>Manage adhan and iqama times for all five daily prayers</p>
      </div>

      {/* Today's Prayer Cards */}
      <div className="card mb-5">
        <div className="card-header">
          <span className="card-title">🗓️ Today's Prayer Schedule — {selectedMonth}</span>
          <select
            className="form-control"
            style={{ width: "auto" }}
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          >
            {["June 2025", "July 2025", "August 2025"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </div>
        <div className="prayer-grid">
          {prayers.map((p) => (
            <div key={p.name} className={`prayer-card ${p.active ? "active" : ""}`}>
              <div className="prayer-icon">{p.icon}</div>
              <div className="prayer-name">{p.name}</div>
              <div className="prayer-time">{p.adhan}</div>
              <div className="prayer-iqama">Iqama: {p.iqama}</div>
              {p.active && (
                <div style={{ marginTop: 8 }}>
                  <span style={{ background: "rgba(255,255,255,0.25)", color: "#fff", padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 700 }}>
                    ▶ NEXT PRAYER
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Weekly Schedule + Edit Form */}
      <div className="grid-2">
        {/* Edit Times */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">✏️ Update Prayer Times</span>
            <span className="badge badge-green">Today</span>
          </div>
          <div className="form-group">
            <label className="form-label">Select Date</label>
            <input type="date" className="form-control" defaultValue="2025-06-15" />
          </div>
          {prayers.map((p) => (
            <div key={p.name} style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 12, alignItems: "center" }}>
              <div style={{ fontWeight: 700, fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}>
                {p.icon} {p.name}
              </div>
              <div>
                <label className="form-label" style={{ fontSize: 10 }}>Adhan</label>
                <input type="time" className="form-control" defaultValue={p.adhan} />
              </div>
              <div>
                <label className="form-label" style={{ fontSize: 10 }}>Iqama</label>
                <input type="time" className="form-control" defaultValue={p.iqama} />
              </div>
            </div>
          ))}
          <div className="form-group">
            <label className="form-label">Jumu'ah Khutbah Time</label>
            <input type="time" className="form-control" defaultValue="13:00" />
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-primary w-full">💾 Save Times</button>
            <button className="btn btn-outline">Reset</button>
          </div>
        </div>

        {/* Imam Schedule */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">👳 Imam Schedule</span>
            <button className="btn btn-primary btn-sm">+ Add Imam</button>
          </div>
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Imam</th>
                  <th>Role</th>
                  <th>Days</th>
                  <th>Prayer</th>
                </tr>
              </thead>
              <tbody>
                {imams.map((im) => (
                  <tr key={im.name}>
                    <td>
                      <div className="flex items-center gap-2">
                        <div className="member-avatar" style={{ background: "var(--green)" }}>
                          {im.name.charAt(0)}
                        </div>
                        <span className="font-bold" style={{ fontSize: 12 }}>{im.name}</span>
                      </div>
                    </td>
                    <td><span className="badge badge-green" style={{ fontSize: 10 }}>{im.role}</span></td>
                    <td className="text-xs text-muted">{im.days}</td>
                    <td className="text-xs">{im.prayer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Special prayers */}
          <div style={{ marginTop: 20 }}>
            <div className="card-header" style={{ marginBottom: 12 }}>
              <span className="card-title" style={{ fontSize: 13 }}>🌙 Special Prayers</span>
            </div>
            {[
              { name: "Tarawih", time: "20:30", period: "Ramadan only", status: "Inactive" },
              { name: "Tahajjud", time: "03:30", period: "Year-round", status: "Active" },
              { name: "Eid ul-Fitr", time: "07:00", period: "Annual", status: "Upcoming" },
              { name: "Eid ul-Adha", time: "07:30", period: "Annual", status: "Upcoming" },
            ].map((sp) => (
              <div key={sp.name} className="flex items-center justify-between" style={{ padding: "8px 0", borderBottom: "1px solid #f1f5f9" }}>
                <div>
                  <div className="text-sm font-bold">{sp.name}</div>
                  <div className="text-xs text-muted">{sp.period} — {sp.time}</div>
                </div>
                <span className={`badge ${sp.status === "Active" ? "badge-green" : sp.status === "Inactive" ? "badge-gray" : "badge-yellow"}`}>
                  {sp.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Weekly Table */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">📅 Weekly Prayer Schedule</span>
          <button className="btn btn-outline btn-sm">🖨️ Print</button>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Day</th>
                <th>Fajr</th>
                <th>Dhuhr</th>
                <th>Asr</th>
                <th>Maghrib</th>
                <th>Isha</th>
                <th>Jumu'ah</th>
              </tr>
            </thead>
            <tbody>
              {weeklySchedule.map((row) => (
                <tr key={row.day} style={{ fontWeight: row.day === "Friday" ? 700 : 400 }}>
                  <td>
                    <span className={`badge ${row.day === "Friday" ? "badge-green" : "badge-gray"}`}>
                      {row.day}
                    </span>
                  </td>
                  <td className="text-sm">{row.fajr}</td>
                  <td className="text-sm">{row.dhuhr}</td>
                  <td className="text-sm">{row.asr}</td>
                  <td className="text-sm">{row.maghrib}</td>
                  <td className="text-sm">{row.isha}</td>
                  <td className="text-sm">
                    {row.jumah !== "-" ? <span className="badge badge-green">{row.jumah}</span> : <span className="text-muted">—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
