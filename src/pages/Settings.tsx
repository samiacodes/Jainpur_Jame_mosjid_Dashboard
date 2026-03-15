import { useState } from "react";

export default function Settings() {
  const [notifications, setNotifications] = useState(true);
  const [sms, setSms] = useState(true);
  const [email, setEmail] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [prayerAlert, setPrayerAlert] = useState(true);
  const [autoBackup, setAutoBackup] = useState(true);

  return (
    <div>
      <div className="page-header">
        <h1>⚙️ Settings</h1>
        <p>Configure masjid system preferences and management options</p>
      </div>

      {/* Masjid Profile */}
      <div className="settings-section">
        <div className="settings-section-header">🕌 Masjid Profile</div>
        <div style={{ padding: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 20, flexWrap: "wrap" }}>
            <div style={{
              width: 80, height: 80, borderRadius: "50%",
              background: "linear-gradient(135deg, var(--green), var(--green-light))",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 36, flexShrink: 0
            }}>🕌</div>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700 }}>Masjid Al-Noor</h3>
              <p style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>Est. 1995 — Karachi, Pakistan</p>
              <button className="btn btn-outline btn-sm" style={{ marginTop: 8 }}>📷 Change Logo</button>
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Masjid Name</label>
              <input type="text" className="form-control" defaultValue="Masjid Al-Noor" />
            </div>
            <div className="form-group">
              <label className="form-label">Registration Number</label>
              <input type="text" className="form-control" defaultValue="MSQ-2025-001" />
            </div>
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input type="tel" className="form-control" defaultValue="+92-21-1234567" />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" defaultValue="info@masjidalnoor.pk" />
            </div>
            <div className="form-group" style={{ gridColumn: "1/-1" }}>
              <label className="form-label">Address</label>
              <input type="text" className="form-control" defaultValue="Block 5, Gulshan-e-Iqbal, Karachi, Pakistan" />
            </div>
            <div className="form-group">
              <label className="form-label">City</label>
              <input type="text" className="form-control" defaultValue="Karachi" />
            </div>
            <div className="form-group">
              <label className="form-label">Country</label>
              <select className="form-control">
                <option>Pakistan</option>
                <option>Saudi Arabia</option>
                <option>UAE</option>
                <option>United Kingdom</option>
                <option>United States</option>
              </select>
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 4 }}>
            <button className="btn btn-primary">💾 Save Profile</button>
            <button className="btn btn-outline">Reset</button>
          </div>
        </div>
      </div>

      {/* Prayer Settings */}
      <div className="settings-section">
        <div className="settings-section-header">🕌 Prayer Settings</div>
        <div style={{ padding: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
            <div className="form-group">
              <label className="form-label">Prayer Calculation Method</label>
              <select className="form-control">
                <option>University of Islamic Sciences, Karachi</option>
                <option>Muslim World League</option>
                <option>Egyptian General Authority</option>
                <option>Umm Al-Qura University, Makkah</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Madhab (Asr Calculation)</label>
              <select className="form-control">
                <option>Hanafi</option>
                <option>Shafi'i</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Timezone</label>
              <select className="form-control">
                <option>Asia/Karachi (PKT +5:00)</option>
                <option>Asia/Riyadh (AST +3:00)</option>
                <option>Europe/London (GMT +0:00)</option>
                <option>America/New_York (EST -5:00)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Display Format</label>
              <select className="form-control">
                <option>12-hour (AM/PM)</option>
                <option>24-hour</option>
              </select>
            </div>
          </div>
        </div>
        <div className="settings-row">
          <div className="settings-row-label">
            <h4>Prayer Adhan Audio</h4>
            <p>Enable adhan audio alert in the system</p>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={prayerAlert} onChange={() => setPrayerAlert(!prayerAlert)} />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="settings-row">
          <div className="settings-row-label">
            <h4>Auto Prayer Time Update</h4>
            <p>Automatically update times based on location</p>
          </div>
          <label className="toggle">
            <input type="checkbox" defaultChecked />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      {/* Notification Settings */}
      <div className="settings-section">
        <div className="settings-section-header">🔔 Notification Settings</div>
        <div className="settings-row">
          <div className="settings-row-label">
            <h4>Push Notifications</h4>
            <p>Receive in-app notifications for all activities</p>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={notifications} onChange={() => setNotifications(!notifications)} />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="settings-row">
          <div className="settings-row-label">
            <h4>SMS Alerts</h4>
            <p>Send SMS to members for important announcements</p>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={sms} onChange={() => setSms(!sms)} />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="settings-row">
          <div className="settings-row-label">
            <h4>Email Notifications</h4>
            <p>Send email newsletters to registered members</p>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={email} onChange={() => setEmail(!email)} />
            <span className="toggle-slider" />
          </label>
        </div>
        <div className="settings-row">
          <div className="settings-row-label">
            <h4>Dark Mode</h4>
            <p>Switch to dark theme for the dashboard</p>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      {/* Finance Settings */}
      <div className="settings-section">
        <div className="settings-section-header">💰 Finance Settings</div>
        <div style={{ padding: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Currency</label>
              <select className="form-control">
                <option>PKR – Pakistani Rupee</option>
                <option>SAR – Saudi Riyal</option>
                <option>USD – US Dollar</option>
                <option>GBP – British Pound</option>
                <option>AED – UAE Dirham</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Fiscal Year Start</label>
              <select className="form-control">
                <option>January</option>
                <option>April</option>
                <option>July</option>
                <option>Muharram (Islamic)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Bank Account Name</label>
              <input type="text" className="form-control" defaultValue="Masjid Al-Noor Trust" />
            </div>
            <div className="form-group">
              <label className="form-label">Bank Account Number</label>
              <input type="text" className="form-control" defaultValue="****-****-1234" />
            </div>
          </div>
        </div>
        <div className="settings-row">
          <div className="settings-row-label">
            <h4>Auto Backup Finance Data</h4>
            <p>Automatically backup financial records daily</p>
          </div>
          <label className="toggle">
            <input type="checkbox" checked={autoBackup} onChange={() => setAutoBackup(!autoBackup)} />
            <span className="toggle-slider" />
          </label>
        </div>
      </div>

      {/* Admin Account */}
      <div className="settings-section">
        <div className="settings-section-header">👤 Admin Account</div>
        <div style={{ padding: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            <div className="form-group">
              <label className="form-label">Admin Name</label>
              <input type="text" className="form-control" defaultValue="Admin User" />
            </div>
            <div className="form-group">
              <label className="form-label">Admin Email</label>
              <input type="email" className="form-control" defaultValue="admin@masjid.com" />
            </div>
            <div className="form-group">
              <label className="form-label">New Password</label>
              <input type="password" className="form-control" placeholder="Enter new password" />
            </div>
            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input type="password" className="form-control" placeholder="Confirm new password" />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button className="btn btn-primary">💾 Update Account</button>
            <button className="btn btn-danger">🚪 Logout</button>
          </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="settings-section" style={{ border: "2px solid #fecaca" }}>
        <div className="settings-section-header" style={{ background: "#fef2f2", color: "#dc2626" }}>
          ⚠️ Danger Zone
        </div>
        <div style={{ padding: "20px", display: "flex", gap: 12, flexWrap: "wrap" }}>
          <button className="btn btn-outline btn-sm">📦 Export All Data</button>
          <button className="btn btn-outline btn-sm">🔄 Reset Statistics</button>
          <button className="btn btn-danger btn-sm">🗑️ Delete All Records</button>
        </div>
      </div>
    </div>
  );
}
