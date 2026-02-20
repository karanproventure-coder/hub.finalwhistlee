import { useState } from "react";
import {
  Plus, Search, Filter, MoreHorizontal,
  Calendar, Flag, CheckCircle2, Circle,
  Clock, AlertCircle, ChevronDown, X,
  Paperclip, MessageSquare, Tag
} from "lucide-react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:        #080c14;
    --surface:   #0d1220;
    --surface2:  #111827;
    --surface3:  #1a2235;
    --border:    rgba(255,255,255,0.06);
    --border2:   rgba(255,255,255,0.11);
    --indigo:    #6366f1;
    --indigo-dim:rgba(99,102,241,0.14);
    --purple:    #a855f7;
    --text:      #f1f5f9;
    --muted:     #64748b;
    --muted2:    #94a3b8;
    --green:     #10b981;
    --green-dim: rgba(16,185,129,0.13);
    --red:       #f43f5e;
    --red-dim:   rgba(244,63,94,0.13);
    --amber:     #f59e0b;
    --amber-dim: rgba(245,158,11,0.13);
    --blue:      #3b82f6;
    --blue-dim:  rgba(59,130,246,0.13);
  }

  .task-root {
    min-height: 100vh;
    background: var(--bg);
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    position: relative;
    overflow-x: hidden;
  }
  .task-root::before {
    content: '';
    position: fixed;
    top: -120px; left: -80px;
    width: 440px; height: 440px;
    background: radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 65%);
    pointer-events: none; z-index: 0;
  }

  /* ─── Topbar ─── */
  .task-topbar {
    display: flex; align-items: center; justify-content: space-between;
    padding: 1.4rem 2.5rem;
    border-bottom: 1px solid var(--border);
    background: rgba(8,12,20,0.85);
    backdrop-filter: blur(14px);
    position: sticky; top: 0; z-index: 30;
    animation: fadeDown 0.4s ease both;
  }
  @keyframes fadeDown { from { opacity:0; transform:translateY(-10px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeUp   { from { opacity:0; transform:translateY(14px);  } to { opacity:1; transform:translateY(0); } }
  @keyframes popIn    { from { opacity:0; transform:scale(0.94);       } to { opacity:1; transform:scale(1);     } }
  @keyframes slideRight { from { opacity:0; transform:translateX(-10px); } to { opacity:1; transform:translateX(0); } }

  .topbar-left h1 {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem; font-weight: 700;
    letter-spacing: -0.02em;
  }
  .topbar-left p { font-size: 0.78rem; color: var(--muted); margin-top: 2px; }

  .topbar-right { display: flex; align-items: center; gap: 0.7rem; }

  .search-wrap {
    display: flex; align-items: center; gap: 0.5rem;
    background: var(--surface); border: 1px solid var(--border);
    border-radius: 8px; padding: 0.48rem 0.9rem;
    font-size: 0.825rem; color: var(--muted);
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
  .btn-primary:hover { opacity:0.9; transform:translateY(-1px); }

  /* ─── Progress Summary Bar ─── */
  .summary-bar {
    display: flex; align-items: center; gap: 2rem;
    padding: 1rem 2.5rem;
    border-bottom: 1px solid var(--border);
    animation: fadeUp 0.45s ease 0.1s both;
    position: relative; z-index: 1;
    overflow-x: auto;
  }
  .summary-stat {
    display: flex; align-items: center; gap: 0.55rem;
    white-space: nowrap; flex-shrink: 0;
  }
  .summary-dot { width: 8px; height: 8px; border-radius: 50%; flex-shrink: 0; }
  .summary-label { font-size: 0.78rem; color: var(--muted); }
  .summary-count { font-family: 'Syne', sans-serif; font-size: 1rem; font-weight: 700; }
  .summary-divider { width: 1px; height: 28px; background: var(--border); flex-shrink: 0; }

  .overall-progress { margin-left: auto; display: flex; align-items: center; gap: 0.75rem; flex-shrink: 0; }
  .progress-track {
    width: 160px; height: 6px;
    background: var(--surface3); border-radius: 10px; overflow: hidden;
  }
  .progress-fill {
    height: 100%;
    background: linear-gradient(90deg, var(--indigo), var(--purple));
    border-radius: 10px;
    transition: width 0.6s ease;
  }
  .progress-label { font-size: 0.78rem; color: var(--muted2); white-space: nowrap; }

  /* ─── Kanban Board ─── */
  .board {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.2rem;
    padding: 1.5rem 2.5rem 2.5rem;
    position: relative; z-index: 1;
    align-items: start;
    animation: fadeUp 0.5s ease 0.2s both;
  }

  /* ─── Column ─── */
  .col {
    display: flex; flex-direction: column; gap: 0.75rem;
  }
  .col-header {
    display: flex; align-items: center; justify-content: space-between;
    margin-bottom: 0.25rem;
  }
  .col-title-group { display: flex; align-items: center; gap: 0.5rem; }
  .col-indicator { width: 10px; height: 10px; border-radius: 50%; flex-shrink: 0; }
  .col-title { font-family: 'Syne', sans-serif; font-size: 0.9rem; font-weight: 700; }
  .col-count {
    font-size: 0.68rem; font-weight: 600;
    padding: 2px 7px; border-radius: 20px;
    background: var(--surface2);
    color: var(--muted2);
    border: 1px solid var(--border);
  }
  .col-menu-btn {
    width: 26px; height: 26px; border-radius: 6px;
    background: none; border: none; color: var(--muted);
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: all 0.15s;
  }
  .col-menu-btn:hover { background: var(--surface2); color: var(--text); }

  /* ─── Task Card ─── */
  .task-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 1rem;
    cursor: pointer;
    transition: border-color 0.22s, transform 0.22s, box-shadow 0.22s;
    animation: slideRight 0.35s ease both;
    position: relative;
    overflow: hidden;
  }
  .task-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0;
    width: 3px; height: 100%;
    background: var(--card-accent, transparent);
    border-radius: 12px 0 0 12px;
    transition: opacity 0.2s;
  }
  .task-card:hover {
    border-color: rgba(99,102,241,0.28);
    transform: translateY(-3px) translateX(1px);
    box-shadow: 0 10px 32px rgba(0,0,0,0.35), 0 0 0 1px rgba(99,102,241,0.08);
  }

  .card-top { display: flex; align-items: flex-start; justify-content: space-between; margin-bottom: 0.6rem; }
  .card-tags { display: flex; gap: 0.3rem; flex-wrap: wrap; }
  .card-tag {
    font-size: 0.6rem; font-weight: 600;
    padding: 2px 7px; border-radius: 20px;
    text-transform: uppercase; letter-spacing: 0.06em;
  }
  .card-more {
    width: 22px; height: 22px; border-radius: 5px;
    background: none; border: none; color: var(--muted);
    cursor: pointer; display: flex; align-items: center; justify-content: center;
    transition: all 0.15s; flex-shrink: 0;
  }
  .card-more:hover { background: var(--surface2); color: var(--text); }

  .card-title {
    font-size: 0.875rem; font-weight: 500;
    color: var(--text); line-height: 1.4;
    margin-bottom: 0.75rem;
  }
  .card-title.done { text-decoration: line-through; color: var(--muted); }

  /* Priority */
  .card-priority {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 0.68rem; font-weight: 600;
    margin-bottom: 0.65rem;
  }

  /* Progress mini-bar */
  .card-progress-wrap { margin-bottom: 0.75rem; }
  .card-progress-label { display: flex; justify-content: space-between; font-size: 0.68rem; color: var(--muted); margin-bottom: 3px; }
  .card-progress-track { height: 4px; background: var(--surface3); border-radius: 10px; overflow: hidden; }
  .card-progress-fill { height: 100%; border-radius: 10px; }

  /* Card footer */
  .card-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 0.65rem;
    border-top: 1px solid var(--border);
  }
  .card-avatars { display: flex; }
  .card-avatar {
    width: 22px; height: 22px; border-radius: 50%;
    border: 2px solid var(--surface);
    display: flex; align-items: center; justify-content: center;
    font-size: 0.55rem; font-weight: 700;
    margin-left: -6px; flex-shrink: 0;
  }
  .card-avatar:first-child { margin-left: 0; }

  .card-meta { display: flex; align-items: center; gap: 0.8rem; }
  .card-meta-item {
    display: flex; align-items: center; gap: 3px;
    font-size: 0.7rem; color: var(--muted);
  }

  /* ─── Add Task Button ─── */
  .add-task-btn {
    display: flex; align-items: center; gap: 0.5rem;
    width: 100%; padding: 0.65rem;
    background: none; border: 1px dashed var(--border2);
    border-radius: 10px; color: var(--muted);
    font-family: 'DM Sans', sans-serif; font-size: 0.82rem;
    cursor: pointer; transition: all 0.2s;
    margin-top: 0.25rem;
  }
  .add-task-btn:hover { border-color: var(--indigo); color: #a5b4fc; background: var(--indigo-dim); }

  /* ─── Quick Add Form ─── */
  .quick-add {
    background: var(--surface2);
    border: 1px solid var(--indigo);
    border-radius: 10px;
    padding: 0.75rem;
    animation: popIn 0.25s ease both;
  }
  .quick-add input {
    width: 100%; background: none; border: none; outline: none;
    color: var(--text); font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem; margin-bottom: 0.5rem;
  }
  .quick-add input::placeholder { color: var(--muted); }
  .quick-add-actions { display: flex; gap: 0.4rem; }
  .qa-btn {
    padding: 0.3rem 0.7rem; border-radius: 6px;
    font-family: 'DM Sans', sans-serif; font-size: 0.75rem;
    cursor: pointer; transition: all 0.15s;
  }
  .qa-confirm { background: var(--indigo); border: none; color: #fff; font-weight: 500; }
  .qa-confirm:hover { background: #4f46e5; }
  .qa-cancel { background: none; border: 1px solid var(--border2); color: var(--muted); }
  .qa-cancel:hover { color: var(--text); }

  @media (max-width: 1100px) {
    .board { grid-template-columns: repeat(2, 1fr); }
  }
  @media (max-width: 640px) {
    .board { grid-template-columns: 1fr; padding: 1rem 1rem 2rem; }
    .task-topbar { padding: 1rem; }
    .summary-bar { padding: 0.75rem 1rem; }
  }
`;

/* ── Data ── */
const INITIAL_TASKS = {
  backlog: [
    { id: 1, title: "Redesign onboarding flow for new users", tags: [{ label: "UX", color: "#6366f1", bg: "rgba(99,102,241,0.15)" }], priority: "medium", due: "Mar 5", assignees: [{ initials: "AK", color: "#6366f1" }, { initials: "SM", color: "#a855f7" }], comments: 3, attachments: 1, progress: 25 },
    { id: 2, title: "Set up CI/CD pipeline with GitHub Actions", tags: [{ label: "DevOps", color: "#3b82f6", bg: "rgba(59,130,246,0.15)" }], priority: "high", due: "Feb 28", assignees: [{ initials: "JR", color: "#10b981" }], comments: 1, attachments: 0, progress: 0 },
    { id: 3, title: "Write API documentation for v2 endpoints", tags: [{ label: "Docs", color: "#f59e0b", bg: "rgba(245,158,11,0.15)" }], priority: "low", due: "Mar 12", assignees: [{ initials: "ML", color: "#f59e0b" }], comments: 0, attachments: 2, progress: 10 },
  ],
  inprogress: [
    { id: 4, title: "Implement dark mode toggle across all pages", tags: [{ label: "Frontend", color: "#6366f1", bg: "rgba(99,102,241,0.15)" }], priority: "high", due: "Feb 22", assignees: [{ initials: "AK", color: "#6366f1" }, { initials: "JR", color: "#10b981" }], comments: 5, attachments: 3, progress: 65 },
    { id: 5, title: "Optimize database queries for reports module", tags: [{ label: "Backend", color: "#10b981", bg: "rgba(16,185,129,0.15)" }], priority: "high", due: "Feb 21", assignees: [{ initials: "SM", color: "#a855f7" }], comments: 2, attachments: 0, progress: 45 },
    { id: 6, title: "Build team permissions & role management", tags: [{ label: "Feature", color: "#a855f7", bg: "rgba(168,85,247,0.15)" }], priority: "medium", due: "Mar 1", assignees: [{ initials: "ML", color: "#f59e0b" }, { initials: "AK", color: "#6366f1" }], comments: 7, attachments: 1, progress: 80 },
  ],
  review: [
    { id: 7, title: "User authentication security audit", tags: [{ label: "Security", color: "#f43f5e", bg: "rgba(244,63,94,0.15)" }], priority: "high", due: "Feb 20", assignees: [{ initials: "JR", color: "#10b981" }], comments: 4, attachments: 2, progress: 95 },
    { id: 8, title: "Mobile responsive fixes for dashboard", tags: [{ label: "Frontend", color: "#6366f1", bg: "rgba(99,102,241,0.15)" }], priority: "medium", due: "Feb 22", assignees: [{ initials: "AK", color: "#6366f1" }], comments: 2, attachments: 0, progress: 90 },
  ],
  done: [
    { id: 9, title: "Integrate Stripe payment gateway", tags: [{ label: "Backend", color: "#10b981", bg: "rgba(16,185,129,0.15)" }], priority: "high", due: "Feb 15", assignees: [{ initials: "SM", color: "#a855f7" }, { initials: "JR", color: "#10b981" }], comments: 8, attachments: 4, progress: 100, done: true },
    { id: 10, title: "Launch product analytics tracking", tags: [{ label: "Feature", color: "#a855f7", bg: "rgba(168,85,247,0.15)" }], priority: "medium", due: "Feb 14", assignees: [{ initials: "ML", color: "#f59e0b" }], comments: 3, attachments: 1, progress: 100, done: true },
    { id: 11, title: "Setup error monitoring with Sentry", tags: [{ label: "DevOps", color: "#3b82f6", bg: "rgba(59,130,246,0.15)" }], priority: "low", due: "Feb 10", assignees: [{ initials: "AK", color: "#6366f1" }], comments: 1, attachments: 0, progress: 100, done: true },
  ],
};

const COLUMNS = [
  { key: "backlog",    label: "Backlog",     color: "#64748b", accent: "#64748b" },
  { key: "inprogress", label: "In Progress", color: "#6366f1", accent: "#6366f1" },
  { key: "review",    label: "In Review",   color: "#f59e0b", accent: "#f59e0b" },
  { key: "done",      label: "Done",        color: "#10b981", accent: "#10b981" },
];

const PRIORITY = {
  high:   { label: "High",   color: "#f43f5e", icon: "▲" },
  medium: { label: "Medium", color: "#f59e0b", icon: "●" },
  low:    { label: "Low",    color: "#10b981", icon: "▼" },
};

function TaskCard({ task, delay }) {
  const p = PRIORITY[task.priority];
  return (
    <div
      className="task-card"
      style={{ "--card-accent": task.done ? "#10b981" : "transparent", animationDelay: delay }}
    >
      <div className="card-top">
        <div className="card-tags">
          {task.tags.map(t => (
            <span key={t.label} className="card-tag" style={{ background: t.bg, color: t.color, border: `1px solid ${t.color}33` }}>
              {t.label}
            </span>
          ))}
        </div>
        <button className="card-more"><MoreHorizontal size={13} /></button>
      </div>

      <div className={`card-title ${task.done ? "done" : ""}`}>{task.title}</div>

      <div className="card-priority" style={{ color: p.color }}>
        <span style={{ fontSize: "0.6rem" }}>{p.icon}</span> {p.label} Priority
      </div>

      {task.progress > 0 && (
        <div className="card-progress-wrap">
          <div className="card-progress-label">
            <span>Progress</span><span>{task.progress}%</span>
          </div>
          <div className="card-progress-track">
            <div className="card-progress-fill"
              style={{ width: `${task.progress}%`, background: task.done ? "#10b981" : "linear-gradient(90deg, #6366f1, #a855f7)" }}
            />
          </div>
        </div>
      )}

      <div className="card-footer">
        <div className="card-avatars">
          {task.assignees.map((a, i) => (
            <div key={i} className="card-avatar" style={{ background: a.color + "33", color: a.color, border: `2px solid ${a.color}55` }}>
              {a.initials}
            </div>
          ))}
        </div>
        <div className="card-meta">
          {task.comments > 0 && (
            <span className="card-meta-item"><MessageSquare size={11} />{task.comments}</span>
          )}
          {task.attachments > 0 && (
            <span className="card-meta-item"><Paperclip size={11} />{task.attachments}</span>
          )}
          <span className="card-meta-item" style={{ color: task.due === "Feb 20" || task.due === "Feb 21" ? "#f43f5e" : "var(--muted)" }}>
            <Calendar size={11} />{task.due}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Task() {
  const [tasks, setTasks] = useState(INITIAL_TASKS);
  const [addingTo, setAddingTo] = useState(null);
  const [newTitle, setNewTitle] = useState("");
  const [search, setSearch] = useState("");

  const totalTasks = Object.values(tasks).flat().length;
  const doneTasks = tasks.done.length;
  const progressPct = Math.round((doneTasks / totalTasks) * 100);

  const handleAddTask = (colKey) => {
    if (!newTitle.trim()) { setAddingTo(null); return; }
    const newTask = {
      id: Date.now(),
      title: newTitle.trim(),
      tags: [],
      priority: "medium",
      due: "TBD",
      assignees: [{ initials: "AK", color: "#6366f1" }],
      comments: 0,
      attachments: 0,
      progress: 0,
    };
    setTasks(prev => ({ ...prev, [colKey]: [newTask, ...prev[colKey]] }));
    setNewTitle("");
    setAddingTo(null);
  };

  const filterTasks = (list) =>
    search ? list.filter(t => t.title.toLowerCase().includes(search.toLowerCase())) : list;

  const SUMMARY = [
    { label: "Backlog",     count: tasks.backlog.length,    color: "#64748b" },
    { label: "In Progress", count: tasks.inprogress.length, color: "#6366f1" },
    { label: "In Review",   count: tasks.review.length,     color: "#f59e0b" },
    { label: "Done",        count: tasks.done.length,       color: "#10b981" },
  ];

  return (
    <>
      <style>{styles}</style>
      <div className="task-root">

        {/* Topbar */}
        <div className="task-topbar">
          <div className="topbar-left">
            <h1>Tasks</h1>
            <p>{totalTasks} tasks · {doneTasks} completed</p>
          </div>
          <div className="topbar-right">
            <div className="search-wrap">
              <Search size={13} color="#64748b" />
              <input placeholder="Search tasks…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button className="btn-ghost"><Filter size={14} /> Filter</button>
            <button className="btn-primary"><Plus size={15} /> New Task</button>
          </div>
        </div>

        {/* Summary bar */}
        <div className="summary-bar">
          {SUMMARY.map((s, i) => (
            <>
              {i > 0 && <div key={`div-${i}`} className="summary-divider" />}
              <div key={s.label} className="summary-stat">
                <div className="summary-dot" style={{ background: s.color }} />
                <span className="summary-label">{s.label}</span>
                <span className="summary-count" style={{ color: s.color }}>{s.count}</span>
              </div>
            </>
          ))}
          <div className="overall-progress">
            <span className="progress-label">{progressPct}% complete</span>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPct}%` }} />
            </div>
          </div>
        </div>

        {/* Kanban Board */}
        <div className="board">
          {COLUMNS.map(col => {
            const colTasks = filterTasks(tasks[col.key]);
            return (
              <div className="col" key={col.key}>
                <div className="col-header">
                  <div className="col-title-group">
                    <div className="col-indicator" style={{ background: col.color, boxShadow: `0 0 6px ${col.color}66` }} />
                    <span className="col-title">{col.label}</span>
                    <span className="col-count">{colTasks.length}</span>
                  </div>
                  <button className="col-menu-btn"><MoreHorizontal size={14} /></button>
                </div>

                {colTasks.map((task, i) => (
                  <TaskCard key={task.id} task={task} delay={`${i * 0.06}s`} />
                ))}

                {addingTo === col.key ? (
                  <div className="quick-add">
                    <input
                      autoFocus
                      placeholder="Task title…"
                      value={newTitle}
                      onChange={e => setNewTitle(e.target.value)}
                      onKeyDown={e => { if (e.key === "Enter") handleAddTask(col.key); if (e.key === "Escape") setAddingTo(null); }}
                    />
                    <div className="quick-add-actions">
                      <button className="qa-btn qa-confirm" onClick={() => handleAddTask(col.key)}>Add</button>
                      <button className="qa-btn qa-cancel" onClick={() => { setAddingTo(null); setNewTitle(""); }}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <button className="add-task-btn" onClick={() => setAddingTo(col.key)}>
                    <Plus size={14} /> Add task
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}