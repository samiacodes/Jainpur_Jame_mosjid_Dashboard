import { useState } from "react";

const transactions = [
  { id: 1, date: "2025-06-15", type: "Income", category: "Donation", description: "Friday Donation Collection", amount: 45000, by: "Cash" },
  { id: 2, date: "2025-06-14", type: "Expense", category: "Utilities", description: "Electricity Bill - May", amount: 8500, by: "Bank Transfer" },
  { id: 3, date: "2025-06-13", type: "Income", category: "Zakat", description: "Zakat Fitr Collection", amount: 32000, by: "Cash" },
  { id: 4, date: "2025-06-12", type: "Expense", category: "Maintenance", description: "AC Repair – Hall", amount: 12000, by: "Cash" },
  { id: 5, date: "2025-06-11", type: "Income", category: "Donation", description: "Online Donation – Umar", amount: 15000, by: "Online" },
  { id: 6, date: "2025-06-10", type: "Expense", category: "Staff Salary", description: "Imam Monthly Salary", amount: 30000, by: "Bank Transfer" },
  { id: 7, date: "2025-06-09", type: "Income", category: "Sadaqah", description: "Anonymous Sadaqah", amount: 5000, by: "Cash" },
  { id: 8, date: "2025-06-08", type: "Expense", category: "Events", description: "Ramadan Event Expenses", amount: 18000, by: "Cash" },
];

const budgets = [
  { name: "Renovation Fund", target: 500000, raised: 320000, color: "var(--green)" },
  { name: "Education Program", target: 200000, raised: 145000, color: "#3b82f6" },
  { name: "Zakat Distribution", target: 300000, raised: 210000, color: "var(--gold)" },
  { name: "Emergency Fund", target: 100000, raised: 68000, color: "#8b5cf6" },
];

export default function Finance() {
  const [activeTab, setActiveTab] = useState<"all" | "income" | "expense">("all");
  const [showModal, setShowModal] = useState(false);
  const [txType, setTxType] = useState<"Income" | "Expense">("Income");

  const filtered = transactions.filter((t) => {
    if (activeTab === "all") return true;
    return t.type.toLowerCase() === activeTab;
  });

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12, marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text)" }}>💰 Finance Management</h1>
          <p style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 4 }}>Track income, expenses, and fund allocation</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-primary" onClick={() => { setTxType("Income"); setShowModal(true); }}>➕ Add Income</button>
          <button className="btn btn-danger" onClick={() => { setTxType("Expense"); setShowModal(true); }}>➖ Add Expense</button>
        </div>
      </div>

      {/* Finance Cards */}
      <div className="finance-summary">
        <div className="finance-card income">
          <h3>📥 Total Income (June)</h3>
          <h2>PKR 2,40,000</h2>
          <p>↑ +18% vs May 2025</p>
          <div style={{ marginTop: 8, fontSize: 12, opacity: 0.8 }}>
            Donations: 1,80,000 | Zakat: 60,000
          </div>
        </div>
        <div className="finance-card expense">
          <h3>📤 Total Expense (June)</h3>
          <h2>PKR 85,000</h2>
          <p>↓ -5% vs May 2025</p>
          <div style={{ marginTop: 8, fontSize: 12, opacity: 0.8 }}>
            Salary: 30,000 | Utilities: 18,500
          </div>
        </div>
        <div className="finance-card balance">
          <h3>🏦 Net Balance</h3>
          <h2>PKR 1,55,000</h2>
          <p>Available for allocation</p>
          <div style={{ marginTop: 8, fontSize: 12, opacity: 0.8 }}>
            Total Reserve: PKR 8,45,000
          </div>
        </div>
      </div>

      {/* Fund Goals */}
      <div className="card mb-4">
        <div className="card-header">
          <span className="card-title">🎯 Fund Goals & Progress</span>
          <button className="btn btn-outline btn-sm">+ New Fund</button>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }}>
          {budgets.map((b) => (
            <div key={b.name} className="donation-item">
              <div className="donation-header">
                <span className="donation-name">{b.name}</span>
                <span className="donation-amount">
                  PKR {b.raised.toLocaleString()} / {b.target.toLocaleString()}
                </span>
              </div>
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${(b.raised / b.target) * 100}%`, background: b.color }}
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
                <span className="text-xs text-muted">{Math.round((b.raised / b.target) * 100)}% Complete</span>
                <span className="text-xs text-muted">
                  Remaining: PKR {(b.target - b.raised).toLocaleString()}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Transactions */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">📋 Transactions</span>
          <div style={{ display: "flex", gap: 8 }}>
            {(["all", "income", "expense"] as const).map((t) => (
              <button
                key={t}
                className={`btn btn-sm ${activeTab === t ? "btn-primary" : "btn-outline"}`}
                onClick={() => setActiveTab(t)}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
            <button className="btn btn-outline btn-sm">🖨️ Export</button>
          </div>
        </div>
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Date</th>
                <th>Type</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id}>
                  <td className="text-muted text-sm">{t.id}</td>
                  <td className="text-sm">{t.date}</td>
                  <td>
                    <span className={`badge ${t.type === "Income" ? "badge-green" : "badge-red"}`}>
                      {t.type === "Income" ? "↑" : "↓"} {t.type}
                    </span>
                  </td>
                  <td><span className="badge badge-blue" style={{ fontSize: 10 }}>{t.category}</span></td>
                  <td className="text-sm">{t.description}</td>
                  <td>
                    <span
                      className="font-bold"
                      style={{ color: t.type === "Income" ? "#16a34a" : "#dc2626", fontSize: 13 }}
                    >
                      {t.type === "Income" ? "+" : "-"} PKR {t.amount.toLocaleString()}
                    </span>
                  </td>
                  <td><span className="badge badge-gray">{t.by}</span></td>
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

      {/* Add Transaction Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <span className="modal-title">
                {txType === "Income" ? "➕ Add Income" : "➖ Add Expense"}
              </span>
              <button className="modal-close" onClick={() => setShowModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Type</label>
              <div style={{ display: "flex", gap: 10 }}>
                {(["Income", "Expense"] as const).map((t) => (
                  <button
                    key={t}
                    className={`btn btn-sm ${txType === t ? (t === "Income" ? "btn-primary" : "btn-danger") : "btn-outline"}`}
                    onClick={() => setTxType(t)}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Category *</label>
              <select className="form-control">
                {txType === "Income"
                  ? ["Donation", "Zakat", "Sadaqah", "Fidya", "Kaffarah", "Other"].map((c) => <option key={c}>{c}</option>)
                  : ["Utility Bills", "Staff Salary", "Maintenance", "Events", "Supplies", "Other"].map((c) => <option key={c}>{c}</option>)
                }
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Description *</label>
              <input type="text" className="form-control" placeholder="e.g. Friday donation collection" />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div className="form-group">
                <label className="form-label">Amount (PKR) *</label>
                <input type="number" className="form-control" placeholder="0.00" min={0} />
              </div>
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input type="date" className="form-control" defaultValue="2025-06-15" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Payment Method</label>
              <select className="form-control">
                <option>Cash</option>
                <option>Bank Transfer</option>
                <option>Online</option>
                <option>Cheque</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Notes</label>
              <textarea className="form-control" rows={2} placeholder="Optional notes..." style={{ resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn btn-primary w-full">💾 Save Transaction</button>
              <button className="btn btn-outline" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
