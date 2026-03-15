interface DashboardProps {
  currentTime: Date;
}

const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

const barData = [
  { label: "Jan", income: 70, expense: 45 },
  { label: "Feb", income: 85, expense: 55 },
  { label: "Mar", income: 60, expense: 40 },
  { label: "Apr", income: 90, expense: 60 },
  { label: "May", income: 75, expense: 50 },
  { label: "Jun", income: 95, expense: 65 },
];

const recentActivities = [
  { color: "green", text: "New member registration: Brother Ahmed Ali", time: "2 mins ago" },
  { color: "gold", text: "Donation received: PKR 15,000 from Umar Farooq", time: "18 mins ago" },
  { color: "blue", text: "Jumu'ah event confirmed for this Friday", time: "1 hr ago" },
  { color: "purple", text: "Announcement posted: Ramadan schedule updated", time: "2 hrs ago" },
  { color: "red", text: "Electricity bill paid: PKR 8,500", time: "3 hrs ago" },
  { color: "green", text: "Quran class attendance recorded: 34 students", time: "5 hrs ago" },
];

function getIslamicDate() {
  const now = new Date();
  const hijriDays = ["Ahad","Ithnayn","Thulatha","Arba'a","Khamis","Jumu'ah","Sabt"];
  const hijriMonths = ["Muharram","Safar","Rabi' al-Awwal","Rabi' al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Sha'ban","Ramadan","Shawwal","Dhu al-Qi'dah","Dhu al-Hijjah"];
  const dayOfWeek = hijriDays[now.getDay()];
  const approxHijriMonth = hijriMonths[(now.getMonth() + 9) % 12];
  const approxYear = 1446;
  return { day: dayOfWeek, month: approxHijriMonth, year: approxYear, date: 15 };
}

export default function Dashboard({ currentTime }: DashboardProps) {
  const hijri = getIslamicDate();
  const gregorianDate = `${currentTime.getDate()} ${months[currentTime.getMonth()]} ${currentTime.getFullYear()}`;

  // Prayer countdown simulation
  const nextPrayer = "Asr";
  const hrs = 1, mins = 34, secs = 22;

  return (
    <div>
      {/* Islamic Banner */}
      <div className="islamic-banner">
        <div>
          <h2>بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ</h2>
          <p>Bismillah ir-Rahman ir-Raheem — In the name of Allah, the Most Gracious, the Most Merciful</p>
          <p style={{ marginTop: 6, opacity: 0.7, fontSize: 12 }}>📅 {gregorianDate}</p>
        </div>
        <div className="islamic-banner-date">
          <h3>{hijri.date} {hijri.month} {hijri.year}H</h3>
          <p>Islamic Hijri Calendar</p>
          <p style={{ marginTop: 4, fontSize: 12, opacity: 0.7 }}>يوم {hijri.day}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-icon green">👥</div>
          <div className="stat-info">
            <h3>1,248</h3>
            <p>Total Members</p>
            <div className="stat-change up">↑ +12 this month</div>
          </div>
        </div>
        <div className="stat-card gold">
          <div className="stat-icon gold">💰</div>
          <div className="stat-info">
            <h3>PKR 2.4M</h3>
            <p>Monthly Donations</p>
            <div className="stat-change up">↑ +8.3% vs last month</div>
          </div>
        </div>
        <div className="stat-card blue">
          <div className="stat-icon blue">📅</div>
          <div className="stat-info">
            <h3>18</h3>
            <p>Events This Month</p>
            <div className="stat-change up">↑ +3 new events</div>
          </div>
        </div>
        <div className="stat-card purple">
          <div className="stat-icon purple">📢</div>
          <div className="stat-info">
            <h3>7</h3>
            <p>Active Announcements</p>
            <div className="stat-change up">↑ 3 posted today</div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card mb-5">
        <div className="card-header">
          <span className="card-title">⚡ Quick Actions</span>
        </div>
        <div className="quick-actions" style={{ marginBottom: 0 }}>
          <button className="quick-action-btn">
            <div className="quick-action-icon" style={{ background: "#dcfce7" }}>👤</div>
            <span>Add Member</span>
          </button>
          <button className="quick-action-btn">
            <div className="quick-action-icon" style={{ background: "#fef9c3" }}>💳</div>
            <span>Record Donation</span>
          </button>
          <button className="quick-action-btn">
            <div className="quick-action-icon" style={{ background: "#dbeafe" }}>📣</div>
            <span>New Announcement</span>
          </button>
          <button className="quick-action-btn">
            <div className="quick-action-icon" style={{ background: "#ede9fe" }}>📆</div>
            <span>Add Event</span>
          </button>
          <button className="quick-action-btn">
            <div className="quick-action-icon" style={{ background: "#ccfbf1" }}>🕌</div>
            <span>Prayer Times</span>
          </button>
          <button className="quick-action-btn">
            <div className="quick-action-icon" style={{ background: "#fee2e2" }}>💸</div>
            <span>Add Expense</span>
          </button>
          <button className="quick-action-btn">
            <div className="quick-action-icon" style={{ background: "#f0fdf4" }}>📋</div>
            <span>Report</span>
          </button>
          <button className="quick-action-btn">
            <div className="quick-action-icon" style={{ background: "#faf5ff" }}>📊</div>
            <span>Analytics</span>
          </button>
        </div>
      </div>

      {/* Next Prayer Countdown */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <span className="card-title">🕐 Next Prayer: {nextPrayer}</span>
            <span className="badge badge-green">Today</span>
          </div>
          <div className="countdown-wrap">
            <div className="countdown-box">
              <div className="countdown-num">{String(hrs).padStart(2,"0")}</div>
              <div className="countdown-unit">Hours</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-num">{String(mins).padStart(2,"0")}</div>
              <div className="countdown-unit">Minutes</div>
            </div>
            <div className="countdown-box">
              <div className="countdown-num">{String(secs).padStart(2,"0")}</div>
              <div className="countdown-unit">Seconds</div>
            </div>
          </div>
          <div style={{ marginTop: 12 }}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted">Today's Prayer Summary</span>
            </div>
            {[
              { name: "Fajr", time: "05:12", done: true },
              { name: "Dhuhr", time: "12:28", done: true },
              { name: "Asr", time: "15:48", done: false },
              { name: "Maghrib", time: "18:22", done: false },
              { name: "Isha", time: "19:45", done: false },
            ].map((p) => (
              <div key={p.name} className="flex items-center justify-between" style={{ padding: "6px 0", borderBottom: "1px solid #f1f5f9" }}>
                <span className="text-sm font-bold">{p.name}</span>
                <span className="text-sm text-muted">{p.time}</span>
                <span className={`badge ${p.done ? "badge-green" : "badge-gray"}`}>
                  {p.done ? "✓ Done" : "Upcoming"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Finance Summary */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">💰 Finance Overview</span>
            <span className="card-action">View All</span>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span className="text-sm text-muted">Monthly Income</span>
              <span className="text-sm font-bold" style={{ color: "#16a34a" }}>PKR 2,40,000</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "78%" }} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span className="text-sm text-muted">Monthly Expense</span>
              <span className="text-sm font-bold" style={{ color: "#dc2626" }}>PKR 85,000</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "35%", background: "linear-gradient(90deg,#ef4444,#f87171)" }} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span className="text-sm text-muted">Renovation Fund</span>
              <span className="text-sm font-bold" style={{ color: "#ca8a04" }}>PKR 1,20,000</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill gold" style={{ width: "60%" }} />
            </div>
          </div>
          <div style={{ marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span className="text-sm text-muted">Zakat Fund</span>
              <span className="text-sm font-bold" style={{ color: "#1d4ed8" }}>PKR 55,000</span>
            </div>
            <div className="progress-bar">
              <div className="progress-fill blue" style={{ width: "45%" }} />
            </div>
          </div>

          {/* Donut */}
          <div className="card-header" style={{ marginTop: 8 }}>
            <span className="card-title" style={{ fontSize: 13 }}>📊 Fund Distribution</span>
          </div>
          <div className="donut-wrap">
            <div className="donut">
              <div className="donut-center">100%</div>
            </div>
            <div className="donut-legend">
              {[
                { color: "var(--green)", label: "General Fund", val: "45%" },
                { color: "var(--gold)", label: "Renovation", val: "25%" },
                { color: "#3b82f6", label: "Zakat", val: "15%" },
                { color: "#e2e8f0", label: "Emergency", val: "15%" },
              ].map((l) => (
                <div key={l.label} className="legend-item">
                  <div className="legend-dot" style={{ background: l.color }} />
                  <span>{l.label}</span>
                  <strong>{l.val}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Income/Expense Chart + Recent Activities */}
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <span className="card-title">📈 Income vs Expense (2025)</span>
            <span className="card-action">Export</span>
          </div>
          <div className="bar-chart" style={{ height: 160 }}>
            {barData.map((d) => (
              <div key={d.label} className="bar-group">
                <div style={{ display: "flex", gap: 4, alignItems: "flex-end", flex: 1, width: "100%", justifyContent: "center" }}>
                  <div
                    className="bar green"
                    style={{ height: `${d.income}%`, width: "40%" }}
                    title={`Income: ${d.income}`}
                  />
                  <div
                    className="bar gold"
                    style={{ height: `${d.expense}%`, width: "40%" }}
                    title={`Expense: ${d.expense}`}
                  />
                </div>
                <span className="bar-label">{d.label}</span>
              </div>
            ))}
          </div>
          <div className="flex gap-3 mt-2" style={{ justifyContent: "center" }}>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: "var(--green)" }} />
              <span>Income</span>
            </div>
            <div className="legend-item">
              <div className="legend-dot" style={{ background: "var(--gold)" }} />
              <span>Expense</span>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">🔔 Recent Activity</span>
            <span className="card-action">View All</span>
          </div>
          <ul className="activity-list">
            {recentActivities.map((a, i) => (
              <li key={i} className="activity-item">
                <div className={`activity-dot ${a.color}`} />
                <div>
                  <div className="activity-text">{a.text}</div>
                  <div className="activity-time">{a.time}</div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Member Overview */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">👥 Recent Members</span>
          <span className="card-action">View All Members</span>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Member</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Donations</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Ahmed Ali", role: "Regular Member", joined: "Jan 2025", donations: "PKR 12,000", status: "Active", color: "#16a34a" },
                { name: "Fatima Zahra", role: "Women's Committee", joined: "Feb 2025", donations: "PKR 8,500", status: "Active", color: "#8b5cf6" },
                { name: "Umar Khan", role: "Youth Leader", joined: "Mar 2025", donations: "PKR 5,000", status: "Active", color: "#3b82f6" },
                { name: "Khadijah Bibi", role: "Regular Member", joined: "Apr 2025", donations: "PKR 3,200", status: "Inactive", color: "#f59e0b" },
                { name: "Ibrahim Siddiq", role: "Imam", joined: "Jan 2024", donations: "PKR 25,000", status: "Active", color: "#1a7c52" },
              ].map((m) => (
                <tr key={m.name}>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="member-avatar" style={{ background: m.color }}>
                        {m.name.charAt(0)}
                      </div>
                      <span className="font-bold">{m.name}</span>
                    </div>
                  </td>
                  <td><span className="text-sm text-muted">{m.role}</span></td>
                  <td className="text-sm">{m.joined}</td>
                  <td><span className="font-bold" style={{ color: "#16a34a" }}>{m.donations}</span></td>
                  <td>
                    <span className={`badge ${m.status === "Active" ? "badge-green" : "badge-gray"}`}>
                      {m.status}
                    </span>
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
