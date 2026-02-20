import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #0a0a0a;
    --surface: #111111;
    --surface2: #161616;
    --border: #1e1e1e;
    --gold: #d4af37;
    --gold-dim: rgba(212,175,55,0.1);
    --text: #f0ece4;
    --muted: #666;
    --muted2: #444;
    --green: #4caf82;
    --red: #e05c5c;
    --blue: #5c8ee0;
  }

  body { background: var(--bg); }

  .dash-root {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
  }



  /* ── Main ── */
  .main {
    display: flex;
    flex-direction: column;
    overflow-x: hidden;
  }

  /* Topbar */
  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.25rem 2.5rem;
    border-bottom: 1px solid var(--border);
    background: var(--bg);
    position: sticky;
    top: 0;
    z-index: 10;
  }
  .topbar-left h1 {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    font-weight: 400;
  }
  .topbar-left p { font-size: 0.8rem; color: var(--muted); margin-top: 0.1rem; }
  .topbar-right { display: flex; align-items: center; gap: 1rem; }

  .search-box {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.5rem 0.9rem;
    font-size: 0.825rem;
    color: var(--muted);
    cursor: pointer;
    transition: border-color 0.2s;
  }
  .search-box:hover { border-color: var(--muted2); }

  .icon-btn {
    width: 36px; height: 36px;
    border-radius: 6px;
    background: var(--surface);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--muted);
    transition: color 0.2s, border-color 0.2s;
    position: relative;
  }
  .icon-btn:hover { color: var(--text); border-color: var(--muted2); }
  .notif-dot {
    position: absolute; top: 7px; right: 7px;
    width: 6px; height: 6px;
    background: var(--gold); border-radius: 50%;
  }

  /* Content */
  .content {
    padding: 2.5rem;
    animation: fadeUp 0.5s ease both;
    height: 89vh;
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* ── KPI Cards ── */
  .kpi-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
  }
  .kpi-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1.4rem;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default;
    position: relative;
    overflow: hidden;
  }
  .kpi-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--accent-color, var(--gold)), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .kpi-card:hover { border-color: #2a2a2a; transform: translateY(-2px); }
  .kpi-card:hover::before { opacity: 1; }

  .kpi-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 1rem;
  }
  .kpi-label { font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
  .kpi-icon {
    width: 32px; height: 32px;
    border-radius: 6px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem;
  }
  .kpi-value { font-size: 1.9rem; font-weight: 600; line-height: 1; margin-bottom: 0.5rem; }
  .kpi-change {
    font-size: 0.78rem;
    display: flex; align-items: center; gap: 0.3rem;
  }
  .up { color: var(--green); }
  .down { color: var(--red); }

  /* ── Charts Row ── */
  .charts-row {
    display: grid;
    grid-template-columns: 2fr 1fr;
    gap: 1rem;
    margin-bottom: 2rem;
  }

  .card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 1.5rem;
  }
  .card-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 1.5rem;
  }
  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.05rem;
    font-weight: 400;
  }
  .card-subtitle { font-size: 0.75rem; color: var(--muted); margin-top: 0.15rem; }

  .pill-tabs {
    display: flex;
    gap: 0.3rem;
    background: var(--surface2);
    border-radius: 6px;
    padding: 0.2rem;
  }
  .pill-tab {
    padding: 0.3rem 0.7rem;
    border-radius: 4px;
    font-size: 0.75rem;
    cursor: pointer;
    color: var(--muted);
    transition: background 0.2s, color 0.2s;
    border: none;
    background: none;
    font-family: 'DM Sans', sans-serif;
  }
  .pill-tab.active { background: var(--gold); color: #0a0a0a; font-weight: 500; }

  /* Bar chart */
  .bar-chart {
    display: flex;
    align-items: flex-end;
    gap: 0.5rem;
    height: 160px;
    padding-top: 0.5rem;
  }
  .bar-group {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 0.4rem;
    height: 100%;
  }
  .bars { display: flex; align-items: flex-end; gap: 3px; flex: 1; width: 100%; }
  .bar {
    flex: 1;
    border-radius: 3px 3px 0 0;
    transition: opacity 0.2s;
    min-height: 4px;
  }
  .bar:hover { opacity: 0.75; }
  .bar-label { font-size: 0.68rem; color: var(--muted); }

  /* Donut */
  .donut-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1.2rem;
  }
  .donut-svg { overflow: visible; }
  .donut-center { font-family: 'Playfair Display', serif; }

  .legend { width: 100%; }
  .legend-item {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.4rem 0;
    border-bottom: 1px solid var(--border);
    font-size: 0.8rem;
  }
  .legend-item:last-child { border-bottom: none; }
  .legend-dot {
    width: 8px; height: 8px; border-radius: 50%;
    margin-right: 0.5rem; flex-shrink: 0;
  }
  .legend-name { display: flex; align-items: center; color: var(--muted); }
  .legend-val { font-weight: 500; }

  /* ── Bottom Row ── */
  .bottom-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
  }

  /* Transactions */
  .tx-item {
    display: flex;
    align-items: center;
    gap: 0.9rem;
    padding: 0.75rem 0;
    border-bottom: 1px solid var(--border);
  }
  .tx-item:last-child { border-bottom: none; }
  .tx-icon {
    width: 36px; height: 36px;
    border-radius: 8px;
    display: flex; align-items: center; justify-content: center;
    font-size: 1rem; flex-shrink: 0;
  }
  .tx-name { font-size: 0.875rem; font-weight: 500; }
  .tx-date { font-size: 0.72rem; color: var(--muted); }
  .tx-amount { margin-left: auto; font-size: 0.875rem; font-weight: 600; }

  /* Activity feed */
  .activity-item {
    display: flex;
    gap: 0.8rem;
    padding: 0.65rem 0;
    border-bottom: 1px solid var(--border);
  }
  .activity-item:last-child { border-bottom: none; }
  .activity-dot-col {
    display: flex; flex-direction: column; align-items: center; gap: 0;
  }
  .activity-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    margin-top: 5px; flex-shrink: 0;
  }
  .activity-line {
    width: 1px; flex: 1; background: var(--border);
    margin-top: 4px;
  }
  .activity-text { font-size: 0.825rem; line-height: 1.5; }
  .activity-text strong { color: var(--text); }
  .activity-time { font-size: 0.72rem; color: var(--muted); margin-top: 0.15rem; }

  @media (max-width: 1100px) {
    .kpi-grid { grid-template-columns: repeat(2, 1fr); }
    .charts-row { grid-template-columns: 1fr; }
    .bottom-row { grid-template-columns: 1fr; }
  }
  @media (max-width: 720px) {
    .content { padding: 1.5rem; }
    .kpi-grid { grid-template-columns: repeat(2, 1fr); }
  }
`;



const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"];
const REVENUE = [55, 72, 61, 88, 74, 95, 82];
const EXPENSES = [38, 45, 50, 55, 43, 62, 58];

const DONUT_DATA = [
  { label: "Products", value: 42, color: "#d4af37" },
  { label: "Services", value: 28, color: "#4caf82" },
  { label: "Subscriptions", value: 18, color: "#5c8ee0" },
  { label: "Other", value: 12, color: "#8b5cf6" },
];

const TRANSACTIONS = [
  { icon: "🛍", bg: "#1a1500", name: "Shopify Revenue", date: "Today, 2:34 PM", amount: "+$4,280", color: "var(--green)" },
  { icon: "💳", bg: "#0a1520", name: "Stripe Payout", date: "Today, 10:12 AM", amount: "+$1,940", color: "var(--green)" },
  { icon: "☁", bg: "#120a1a", name: "AWS Invoice", date: "Yesterday", amount: "-$320", color: "var(--red)" },
  { icon: "🎯", bg: "#0d1a10", name: "Ad Campaign", date: "Feb 18", amount: "-$850", color: "var(--red)" },
  { icon: "📦", bg: "#1a1500", name: "Supplier Payment", date: "Feb 17", amount: "-$2,100", color: "var(--red)" },
];

const ACTIVITY = [
  { color: "#d4af37", text: <><strong>Sarah K.</strong> closed deal with Acme Corp — $18,400</>, time: "2 min ago" },
  { color: "#4caf82", text: <><strong>New signup:</strong> enterprise plan from TechFlow Inc.</>, time: "41 min ago" },
  { color: "#5c8ee0", text: <><strong>James R.</strong> deployed v2.4 to production</>, time: "1 hr ago" },
  { color: "#8b5cf6", text: <><strong>Support ticket</strong> #1842 resolved by Maya L.</>, time: "3 hr ago" },
  { color: "#d4af37", text: <><strong>Q1 Report</strong> exported and shared with board</>, time: "5 hr ago" },
];

// Simple SVG Donut Chart
function DonutChart({ data }) {
  const total = data.reduce((s, d) => s + d.value, 0);
  const r = 60, cx = 70, cy = 70, stroke = 20;
  const circ = 2 * Math.PI * r;
  let offset = 0;

  const slices = data.map((d) => {
    const len = (d.value / total) * circ;
    const slice = { ...d, strokeDasharray: `${len - 2} ${circ - len + 2}`, strokeDashoffset: -(offset) };
    offset += len;
    return slice;
  });

  return (
    <div className="donut-wrap">
      <svg width="140" height="140" className="donut-svg">
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1e1e1e" strokeWidth={stroke} />
        {slices.map((s, i) => (
          <circle key={i} cx={cx} cy={cy} r={r} fill="none"
            stroke={s.color} strokeWidth={stroke}
            strokeDasharray={s.strokeDasharray}
            strokeDashoffset={s.strokeDashoffset}
            transform={`rotate(-90 ${cx} ${cy})`}
            strokeLinecap="butt"
            style={{ transition: "stroke-dasharray 0.5s ease" }}
          />
        ))}
        <text x={cx} y={cy - 6} textAnchor="middle" fill="#f0ece4" fontSize="20" fontFamily="Playfair Display, serif" fontWeight="700">68%</text>
        <text x={cx} y={cy + 12} textAnchor="middle" fill="#666" fontSize="10" fontFamily="DM Sans, sans-serif">target met</text>
      </svg>
      <div className="legend">
        {data.map((d) => (
          <div className="legend-item" key={d.label}>
            <span className="legend-name"><span className="legend-dot" style={{ background: d.color }} />{d.label}</span>
            <span className="legend-val">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("7D");
const kpis = [
    { label: "Total Revenue", value: "$94,280", change: "+12.4%", up: true, icon: "◈", iconBg: "#1a1500", accent: "#d4af37" },
    { label: "Active Users", value: "3,842", change: "+8.1%", up: true, icon: "◉", iconBg: "#0d1a10", accent: "#4caf82" },
    { label: "Conversion", value: "5.27%", change: "-0.3%", up: false, icon: "⊕", iconBg: "#0a1520", accent: "#5c8ee0" },
    { label: "Avg. Order", value: "$248", change: "+3.9%", up: true, icon: "⊞", iconBg: "#120a1a", accent: "#8b5cf6" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="dash-root">
        {/* Main area */}
        <div className="main">
          {/* Topbar */}
          <div className="topbar">
            <div className="topbar-left">
              <h1>Good morning, Alex ✦</h1>
              <p>Friday, February 20, 2026</p>
            </div>
            <div className="topbar-right">
              <div className="search-box">
                <span>⌕</span> Search…
                <span style={{ marginLeft: "1rem", fontSize: "0.7rem", border: "1px solid #2a2a2a", borderRadius: "3px", padding: "0.1rem 0.3rem" }}>⌘K</span>
              </div>
              <div className="icon-btn">
                🔔
                <span className="notif-dot" />
              </div>
              <div className="avatar" style={{ width: 36, height: 36, fontSize: "0.7rem" }}>AK</div>
            </div>
          </div>

          {/* Content */}
          <div className="content">
            {/* KPI Cards */}
            <div className="kpi-grid">
              {kpis.map((k) => (
                <div className="kpi-card" key={k.label} style={{ "--accent-color": k.accent }}>
                  <div className="kpi-header">
                    <span className="kpi-label">{k.label}</span>
                    <div className="kpi-icon" style={{ background: k.iconBg, color: k.accent }}>{k.icon}</div>
                  </div>
                  <div className="kpi-value">{k.value}</div>
                  <div className={`kpi-change ${k.up ? "up" : "down"}`}>
                    {k.up ? "↑" : "↓"} {k.change} vs last month
                  </div>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="charts-row">
              {/* Bar Chart */}
              <div className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">Revenue & Expenses</div>
                    <div className="card-subtitle">Monthly overview</div>
                  </div>
                  <div className="pill-tabs">
                    {["7D", "1M", "3M", "1Y"].map(t => (
                      <button key={t} className={`pill-tab ${activeTab === t ? "active" : ""}`}
                        onClick={() => setActiveTab(t)}>{t}</button>
                    ))}
                  </div>
                </div>
                <div style={{ display: "flex", gap: "1rem", marginBottom: "1rem" }}>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.75rem", color: "var(--muted)" }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: "#d4af37", display: "inline-block" }} />Revenue
                  </span>
                  <span style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontSize: "0.75rem", color: "var(--muted)" }}>
                    <span style={{ width: 10, height: 10, borderRadius: 2, background: "#2a2a2a", border: "1px solid #3a3a3a", display: "inline-block" }} />Expenses
                  </span>
                </div>
                <div className="bar-chart">
                  {MONTHS.map((m, i) => (
                    <div className="bar-group" key={m}>
                      <div className="bars">
                        <div className="bar" style={{ height: `${REVENUE[i]}%`, background: "linear-gradient(to top, #8b6f1a, #d4af37)" }} title={`Revenue $${REVENUE[i]}k`} />
                        <div className="bar" style={{ height: `${EXPENSES[i]}%`, background: "#2a2a2a", border: "1px solid #3a3a3a" }} title={`Expenses $${EXPENSES[i]}k`} />
                      </div>
                      <span className="bar-label">{m}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Donut */}
              <div className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">Revenue Mix</div>
                    <div className="card-subtitle">By source</div>
                  </div>
                </div>
                <DonutChart data={DONUT_DATA} />
              </div>
            </div>

            {/* Bottom */}
            <div className="bottom-row">
              {/* Transactions */}
              <div className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">Recent Transactions</div>
                    <div className="card-subtitle">Last 5 entries</div>
                  </div>
                  <button style={{ fontSize: "0.78rem", color: "var(--gold)", background: "none", border: "none", cursor: "pointer", fontFamily: "DM Sans, sans-serif" }}>
                    View all →
                  </button>
                </div>
                {TRANSACTIONS.map((t, i) => (
                  <div className="tx-item" key={i}>
                    <div className="tx-icon" style={{ background: t.bg }}>{t.icon}</div>
                    <div>
                      <div className="tx-name">{t.name}</div>
                      <div className="tx-date">{t.date}</div>
                    </div>
                    <div className="tx-amount" style={{ color: t.color }}>{t.amount}</div>
                  </div>
                ))}
              </div>

              {/* Activity */}
              <div className="card">
                <div className="card-header">
                  <div>
                    <div className="card-title">Activity Feed</div>
                    <div className="card-subtitle">Team updates</div>
                  </div>
                  <span style={{ fontSize: "0.72rem", color: "var(--muted)", background: "var(--surface2)", padding: "0.25rem 0.6rem", borderRadius: "20px" }}>Live</span>
                </div>
                {ACTIVITY.map((a, i) => (
                  <div className="activity-item" key={i}>
                    <div className="activity-dot-col">
                      <div className="activity-dot" style={{ background: a.color }} />
                      {i < ACTIVITY.length - 1 && <div className="activity-line" />}
                    </div>
                    <div>
                      <div className="activity-text">{a.text}</div>
                      <div className="activity-time">{a.time}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}