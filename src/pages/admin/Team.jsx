import { useState } from "react";
import {
  Search, Plus, MoreHorizontal, Mail,
  Shield, Code, Palette, BarChart2,
  CheckCircle, Clock, Star, Send,
  UserPlus, Filter, ChevronDown, Globe,
  Linkedin, Github, MessageSquare
} from "lucide-react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:          #080c14;
    --surface:     #0d1220;
    --surface2:    #111827;
    --surface3:    #1a2235;
    --border:      rgba(255,255,255,0.06);
    --border2:     rgba(255,255,255,0.11);
    --indigo:      #6366f1;
    --indigo-dim:  rgba(99,102,241,0.14);
    --purple:      #a855f7;
    --text:        #f1f5f9;
    --muted:       #64748b;
    --muted2:      #94a3b8;
    --green:       #10b981;
    --green-dim:   rgba(16,185,129,0.13);
    --red:         #f43f5e;
    --amber:       #f59e0b;
    --amber-dim:   rgba(245,158,11,0.13);
    --blue:        #3b82f6;
  }

  .team-root {
    min-height: 100vh;
    height: 90vh;
    background: var(--bg);
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    position: relative;
    overflow-x: hidden;
  }

  /* Ambient glow */
  .team-root::before {
    content: '';
    position: fixed;
    bottom: -100px; right: -100px;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(168,85,247,0.07) 0%, transparent 65%);
    pointer-events: none; z-index: 0;
  }

  /* ─── Keyframes ─── */
  @keyframes fadeDown  { from { opacity:0; transform:translateY(-10px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeUp    { from { opacity:0; transform:translateY(16px);  } to { opacity:1; transform:translateY(0); } }
  @keyframes scaleIn   { from { opacity:0; transform:scale(0.93);       } to { opacity:1; transform:scale(1);     } }
  @keyframes shimmer   {
    0%   { background-position: -200% center; }
    100% { background-position:  200% center; }
  }

  /* ─── Topbar ─── */
  .team-topbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.4rem 2.5rem;
    border-bottom: 1px solid var(--border);
    background: rgba(8,12,20,0.85);
    backdrop-filter: blur(14px);
    position: sticky; top: 0; z-index: 30;
    animation: fadeDown 0.4s ease both;
  }
  .topbar-left h1 {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem; font-weight: 700; letter-spacing: -0.02em;
  }
  .topbar-left p { font-size: 0.78rem; color: var(--muted); margin-top: 2px; }
  .topbar-right { display: flex; align-items: center; gap: 0.7rem; }

  .search-wrap {
    display: flex; align-items: center; gap: 0.5rem;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; padding: 0.48rem 0.9rem;
    width: 210px; transition: border-color 0.2s, width 0.3s;
  }
  .search-wrap:focus-within { border-color: var(--indigo); width: 250px; }
  .search-wrap input {
    background: none; border: none; outline: none;
    color: var(--text); font-family: 'DM Sans', sans-serif; font-size: 0.825rem; width: 100%;
  }
  .search-wrap input::placeholder { color: var(--muted); }

  .btn-ghost {
    display: flex; align-items: center; gap: 6px;
    padding: 0.48rem 0.85rem;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; color: var(--muted2); cursor: pointer;
    font-family: 'DM Sans', sans-serif; font-size: 0.82rem;
    transition: all 0.2s;
  }
  .btn-ghost:hover { border-color: var(--border2); color: var(--text); }

  .btn-primary {
    display: flex; align-items: center; gap: 6px;
    padding: 0.48rem 1rem;
    background: linear-gradient(135deg, var(--indigo), var(--purple));
    border: none; border-radius: 8px; color: #fff;
    font-family: 'DM Sans', sans-serif; font-size: 0.85rem; font-weight: 500;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(99,102,241,0.3);
    transition: all 0.2s;
  }
  .btn-primary:hover { opacity:0.9; transform:translateY(-1px); box-shadow: 0 6px 22px rgba(99,102,241,0.4); }

  /* ─── Stats Row ─── */
  .stats-row {
    display: grid; grid-template-columns: repeat(4, 1fr);
    gap: 1rem; padding: 1.5rem 2.5rem;
    position: relative; z-index: 1;
    animation: fadeUp 0.45s ease 0.1s both;
  }
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px; padding: 1.1rem 1.3rem;
    display: flex; align-items: center; gap: 1rem;
    transition: border-color 0.22s, transform 0.22s;
    position: relative; overflow: hidden;
  }
  .stat-card::after {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 1px;
    background: linear-gradient(90deg, transparent, var(--sc, #6366f1), transparent);
    opacity: 0; transition: opacity 0.3s;
  }
  .stat-card:hover { border-color: rgba(255,255,255,0.1); transform: translateY(-2px); }
  .stat-card:hover::after { opacity: 1; }
  .stat-icon { width: 40px; height: 40px; border-radius: 10px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .stat-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
  .stat-val { font-family: 'Syne', sans-serif; font-size: 1.55rem; font-weight: 700; line-height: 1.1; }
  .stat-sub { font-size: 0.7rem; color: var(--muted); margin-top: 2px; }

  /* ─── Department Filter ─── */
  .dept-bar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 2.5rem 1.2rem;
    position: relative; z-index: 1;
    animation: fadeUp 0.45s ease 0.18s both;
  }
  .dept-tabs { display: flex; gap: 0.4rem; flex-wrap: wrap; }
  .dept-tab {
    display: flex; align-items: center; gap: 6px;
    padding: 0.38rem 0.9rem;
    border-radius: 20px; border: 1px solid var(--border);
    background: none; color: var(--muted);
    font-family: 'DM Sans', sans-serif; font-size: 0.8rem;
    cursor: pointer; transition: all 0.2s;
  }
  .dept-tab:hover { border-color: var(--border2); color: var(--muted2); }
  .dept-tab.active { background: var(--indigo-dim); border-color: var(--indigo); color: #a5b4fc; }
  .dept-tab-dot { width: 7px; height: 7px; border-radius: 50%; }

  .view-info { font-size: 0.78rem; color: var(--muted); }

  /* ─── Member Grid ─── */
  .member-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 1.1rem;
    padding: 0 2.5rem 2.5rem;
    position: relative; z-index: 1;
  }

  /* ─── Member Card ─── */
  .member-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
    animation: scaleIn 0.4s ease both;
    position: relative;
  }
  .member-card:hover {
    border-color: rgba(99,102,241,0.3);
    transform: translateY(-4px);
    box-shadow: 0 14px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(99,102,241,0.1);
  }

  /* Cover banner */
  .member-cover {
    height: 72px;
    position: relative;
    overflow: hidden;
  }
  .member-cover-pattern {
    position: absolute; inset: 0;
    opacity: 0.6;
  }

  /* Avatar */
  .member-avatar-wrap {
    position: relative;
    margin: -26px 0 0 1.2rem;
    width: fit-content;
    z-index: 2;
  }
  .member-avatar {
    width: 52px; height: 52px; border-radius: 14px;
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700;
    border: 3px solid var(--surface);
    position: relative;
  }
  .member-status-dot {
    position: absolute; bottom: 1px; right: 1px;
    width: 10px; height: 10px; border-radius: 50%;
    border: 2px solid var(--surface);
  }

  /* Body */
  .member-body { padding: 0.6rem 1.2rem 1rem; }
  .member-top-row { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 0.3rem; }
  .member-name { font-family: 'Syne', sans-serif; font-size: 0.975rem; font-weight: 700; }
  .member-role { font-size: 0.75rem; color: var(--muted2); margin-top: 1px; }

  .member-menu {
    width: 26px; height: 26px; border-radius: 6px;
    background: none; border: none; color: var(--muted);
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: all 0.15s;
  }
  .member-menu:hover { background: var(--surface2); color: var(--text); }

  .member-dept-badge {
    display: inline-flex; align-items: center; gap: 5px;
    font-size: 0.68rem; font-weight: 600;
    padding: 3px 9px; border-radius: 20px;
    margin-bottom: 0.85rem;
    text-transform: uppercase; letter-spacing: 0.06em;
  }

  /* Stats mini */
  .member-stats {
    display: grid; grid-template-columns: repeat(3, 1fr);
    gap: 0.5rem; margin-bottom: 0.9rem;
  }
  .mstat {
    background: var(--surface2);
    border: 1px solid var(--border);
    border-radius: 8px; padding: 0.5rem 0.6rem;
    text-align: center;
  }
  .mstat-val { font-family: 'Syne', sans-serif; font-size: 0.95rem; font-weight: 700; }
  .mstat-label { font-size: 0.62rem; color: var(--muted); margin-top: 1px; text-transform: uppercase; letter-spacing: 0.06em; }

  /* Skills */
  .member-skills { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-bottom: 0.9rem; }
  .skill-chip {
    font-size: 0.65rem; font-weight: 500;
    padding: 2px 8px; border-radius: 4px;
    background: var(--surface3);
    border: 1px solid var(--border);
    color: var(--muted2);
    transition: all 0.15s;
  }
  .member-card:hover .skill-chip { border-color: rgba(99,102,241,0.2); }

  /* Footer */
  .member-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 0.75rem;
    border-top: 1px solid var(--border);
  }
  .member-social { display: flex; gap: 0.4rem; }
  .social-btn {
    width: 28px; height: 28px; border-radius: 7px;
    background: var(--surface2); border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--muted);
    transition: all 0.15s;
  }
  .social-btn:hover { border-color: var(--indigo); color: #a5b4fc; background: var(--indigo-dim); }

  .member-action {
    display: flex; align-items: center; gap: 5px;
    padding: 0.35rem 0.8rem;
    background: var(--indigo-dim); border: 1px solid rgba(99,102,241,0.25);
    border-radius: 7px; color: #a5b4fc;
    font-size: 0.75rem; font-weight: 500;
    cursor: pointer; font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }
  .member-action:hover { background: rgba(99,102,241,0.22); border-color: var(--indigo); }

  /* ─── Invite Banner ─── */
  .invite-banner {
    margin: 0 2.5rem 2.5rem;
    padding: 1.4rem 2rem;
    background: linear-gradient(135deg, rgba(99,102,241,0.12), rgba(168,85,247,0.08));
    border: 1px solid rgba(99,102,241,0.2);
    border-radius: 14px;
    display: flex; align-items: center; justify-content: space-between;
    position: relative; z-index: 1;
    overflow: hidden;
    animation: fadeUp 0.5s ease 0.3s both;
  }
  .invite-banner::before {
    content: '';
    position: absolute; top: 0; left: -100%;
    width: 60%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.03), transparent);
    animation: shimmer 3s infinite;
    background-size: 200% auto;
  }
  .invite-text h3 { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; margin-bottom: 3px; }
  .invite-text p { font-size: 0.8rem; color: var(--muted2); }

  @media (max-width: 960px) {
    .stats-row { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 640px) {
    .team-topbar, .dept-bar, .stats-row { padding-left: 1rem; padding-right: 1rem; }
    .member-grid { grid-template-columns: 1fr; padding: 0 1rem 2rem; }
    .invite-banner { margin: 0 1rem 2rem; flex-direction: column; gap: 1rem; align-items: flex-start; }
    .stats-row { gap: 0.6rem; }
  }
`;

/* ── Data ── */
const DEPARTMENTS = [
  { key: "all",      label: "All",        color: "#94a3b8", icon: null },
  { key: "eng",      label: "Engineering",color: "#6366f1", icon: Code },
  { key: "design",   label: "Design",     color: "#a855f7", icon: Palette },
  { key: "product",  label: "Product",    color: "#f59e0b", icon: BarChart2 },
  { key: "security", label: "Security",   color: "#f43f5e", icon: Shield },
];

const MEMBERS = [
  {
    id: 1, name: "Alex Kim", role: "Lead Engineer", dept: "eng",
    initials: "AK", avatarColor: "#6366f1", avatarBg: "rgba(99,102,241,0.2)",
    coverFrom: "#0d1220", coverTo: "#1a1f35",
    status: "online", statusColor: "#10b981",
    tasks: 12, completed: 9, rating: 4.9,
    skills: ["React", "Node.js", "AWS", "TypeScript"],
    joined: "Jan 2023",
  },
  {
    id: 2, name: "Sarah Mitchell", role: "Senior Designer", dept: "design",
    initials: "SM", avatarColor: "#a855f7", avatarBg: "rgba(168,85,247,0.2)",
    coverFrom: "#0d1220", coverTo: "#1f1535",
    status: "online", statusColor: "#10b981",
    tasks: 8, completed: 7, rating: 4.8,
    skills: ["Figma", "Motion", "Branding", "3D"],
    joined: "Mar 2023",
  },
  {
    id: 3, name: "James Rodriguez", role: "DevOps Engineer", dept: "eng",
    initials: "JR", avatarColor: "#10b981", avatarBg: "rgba(16,185,129,0.2)",
    coverFrom: "#0d1220", coverTo: "#0d1f1a",
    status: "away", statusColor: "#f59e0b",
    tasks: 15, completed: 11, rating: 4.7,
    skills: ["Docker", "K8s", "CI/CD", "Terraform"],
    joined: "Feb 2023",
  },
  {
    id: 4, name: "Maya Liu", role: "Product Manager", dept: "product",
    initials: "ML", avatarColor: "#f59e0b", avatarBg: "rgba(245,158,11,0.2)",
    coverFrom: "#0d1220", coverTo: "#1f1a0d",
    status: "online", statusColor: "#10b981",
    tasks: 20, completed: 18, rating: 5.0,
    skills: ["Roadmaps", "OKRs", "Figma", "SQL"],
    joined: "Nov 2022",
  },
  {
    id: 5, name: "Ryan Chen", role: "Security Engineer", dept: "security",
    initials: "RC", avatarColor: "#f43f5e", avatarBg: "rgba(244,63,94,0.2)",
    coverFrom: "#0d1220", coverTo: "#1f0d12",
    status: "offline", statusColor: "#64748b",
    tasks: 6, completed: 6, rating: 4.6,
    skills: ["Pentesting", "SOC", "SIEM", "Zero Trust"],
    joined: "Apr 2023",
  },
  {
    id: 6, name: "Priya Nair", role: "Frontend Engineer", dept: "eng",
    initials: "PN", avatarColor: "#3b82f6", avatarBg: "rgba(59,130,246,0.2)",
    coverFrom: "#0d1220", coverTo: "#0d1525",
    status: "online", statusColor: "#10b981",
    tasks: 11, completed: 8, rating: 4.7,
    skills: ["Vue", "Tailwind", "WebGL", "GSAP"],
    joined: "Jun 2023",
  },
  {
    id: 7, name: "Tom Wallace", role: "UX Researcher", dept: "design",
    initials: "TW", avatarColor: "#ec4899", avatarBg: "rgba(236,72,153,0.2)",
    coverFrom: "#0d1220", coverTo: "#1f0d1a",
    status: "away", statusColor: "#f59e0b",
    tasks: 5, completed: 4, rating: 4.5,
    skills: ["Interviews", "Usability", "Analytics", "Prototyping"],
    joined: "Aug 2023",
  },
  {
    id: 8, name: "Dana Brooks", role: "Product Analyst", dept: "product",
    initials: "DB", avatarColor: "#06b6d4", avatarBg: "rgba(6,182,212,0.2)",
    coverFrom: "#0d1220", coverTo: "#0d1a1f",
    status: "online", statusColor: "#10b981",
    tasks: 9, completed: 9, rating: 4.9,
    skills: ["SQL", "Python", "Mixpanel", "Tableau"],
    joined: "Sep 2023",
  },
];

const STATS = [
  { label: "Total Members", value: "24", sub: "+3 this month",   icon: "👥", color: "#6366f1", bg: "rgba(99,102,241,0.13)" },
  { label: "Online Now",    value: "14", sub: "58% availability", icon: "🟢", color: "#10b981", bg: "rgba(16,185,129,0.13)" },
  { label: "Tasks Done",    value: "72", sub: "this sprint",      icon: "✅", color: "#a855f7", bg: "rgba(168,85,247,0.13)" },
  { label: "Avg. Rating",   value: "4.8", sub: "team performance", icon: "⭐", color: "#f59e0b", bg: "rgba(245,158,11,0.13)" },
];

function CoverPattern({ from, to, color }) {
  return (
    <div className="member-cover-pattern" style={{ background: `linear-gradient(135deg, ${from}, ${to})` }}>
      <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`dots-${color}`} x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1" fill={color} fillOpacity="0.25" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dots-${color})`} />
      </svg>
    </div>
  );
}

function StatusLabel({ status }) {
  const map = { online: "Online", away: "Away", offline: "Offline" };
  const col = { online: "#10b981", away: "#f59e0b", offline: "#64748b" };
  return (
    <span style={{ fontSize: "0.68rem", color: col[status], display: "flex", alignItems: "center", gap: 4, marginTop: 1 }}>
      <span style={{ width: 6, height: 6, borderRadius: "50%", background: col[status], display: "inline-block" }} />
      {map[status]}
    </span>
  );
}

export default function Team() {
  const [activeDept, setActiveDept] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = MEMBERS.filter(m => {
    const matchDept = activeDept === "all" || m.dept === activeDept;
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) ||
                        m.role.toLowerCase().includes(search.toLowerCase());
    return matchDept && matchSearch;
  });

  const deptInfo = (key) => DEPARTMENTS.find(d => d.key === key);

  return (
    <>
      <style>{styles}</style>
      <div className="team-root">

        {/* Topbar */}
        <div className="team-topbar">
          <div className="topbar-left">
            <h1>Team</h1>
            <p>{MEMBERS.length} members across 4 departments</p>
          </div>
          <div className="topbar-right">
            <div className="search-wrap">
              <Search size={13} color="#64748b" />
              <input placeholder="Search members…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button className="btn-ghost"><Filter size={14} /> Filter <ChevronDown size={12} /></button>
            <button className="btn-primary"><UserPlus size={15} /> Invite Member</button>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-row">
          {STATS.map((s, i) => (
            <div className="stat-card" key={s.label} style={{ "--sc": s.color, animationDelay: `${i * 0.07 + 0.1}s` }}>
              <div className="stat-icon" style={{ background: s.bg, fontSize: "1.25rem" }}>{s.icon}</div>
              <div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-val" style={{ color: s.color }}>{s.value}</div>
                <div className="stat-sub">{s.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Department tabs */}
        <div className="dept-bar">
          <div className="dept-tabs">
            {DEPARTMENTS.map(d => (
              <button
                key={d.key}
                className={`dept-tab ${activeDept === d.key ? "active" : ""}`}
                onClick={() => setActiveDept(d.key)}
              >
                <div className="dept-tab-dot" style={{ background: d.color }} />
                {d.label}
              </button>
            ))}
          </div>
          <span className="view-info">{filtered.length} member{filtered.length !== 1 ? "s" : ""} shown</span>
        </div>

        {/* Member Grid */}
        <div className="member-grid">
          {filtered.map((m, i) => {
            const dept = deptInfo(m.dept);
            const completionPct = Math.round((m.completed / m.tasks) * 100);
            return (
              <div className="member-card" key={m.id} style={{ animationDelay: `${i * 0.07 + 0.15}s` }}>

                {/* Cover */}
                <div className="member-cover">
                  <CoverPattern from={m.coverFrom} to={m.coverTo} color={m.avatarColor} />
                </div>

                {/* Avatar */}
                <div className="member-avatar-wrap">
                  <div className="member-avatar" style={{ background: m.avatarBg, color: m.avatarColor }}>
                    {m.initials}
                    <div className="member-status-dot" style={{ background: m.statusColor }} />
                  </div>
                </div>

                {/* Body */}
                <div className="member-body">
                  <div className="member-top-row">
                    <div>
                      <div className="member-name">{m.name}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                        <div className="member-role">{m.role}</div>
                        <StatusLabel status={m.status} />
                      </div>
                    </div>
                    <button className="member-menu"><MoreHorizontal size={14} /></button>
                  </div>

                  {/* Department badge */}
                  <div
                    className="member-dept-badge"
                    style={{
                      background: dept?.color + "18",
                      border: `1px solid ${dept?.color}30`,
                      color: dept?.color,
                    }}
                  >
                    {dept?.icon && <dept.icon size={10} />}
                    {dept?.label}
                  </div>

                  {/* Mini stats */}
                  <div className="member-stats">
                    <div className="mstat">
                      <div className="mstat-val" style={{ color: m.avatarColor }}>{m.tasks}</div>
                      <div className="mstat-label">Tasks</div>
                    </div>
                    <div className="mstat">
                      <div className="mstat-val" style={{ color: "#10b981" }}>{completionPct}%</div>
                      <div className="mstat-label">Done</div>
                    </div>
                    <div className="mstat">
                      <div className="mstat-val" style={{ color: "#f59e0b" }}>
                        {m.rating} <span style={{ fontSize: "0.65rem" }}>★</span>
                      </div>
                      <div className="mstat-label">Rating</div>
                    </div>
                  </div>

                  {/* Skills */}
                  <div className="member-skills">
                    {m.skills.map(s => (
                      <span key={s} className="skill-chip">{s}</span>
                    ))}
                  </div>

                  {/* Footer */}
                  <div className="member-footer">
                    <div className="member-social">
                      <button className="social-btn" title="Email"><Mail size={12} /></button>
                      <button className="social-btn" title="Message"><MessageSquare size={12} /></button>
                      <button className="social-btn" title="GitHub"><Github size={12} /></button>
                      <button className="social-btn" title="LinkedIn"><Linkedin size={12} /></button>
                    </div>
                    <button className="member-action">
                      <Send size={11} /> Message
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Invite Banner */}
        <div className="invite-banner">
          <div className="invite-text">
            <h3>Grow your team 🚀</h3>
            <p>Invite colleagues to collaborate on projects and tasks.</p>
          </div>
          <button className="btn-primary" style={{ flexShrink: 0 }}>
            <UserPlus size={15} /> Send Invites
          </button>
        </div>

      </div>
    </>
  );
}