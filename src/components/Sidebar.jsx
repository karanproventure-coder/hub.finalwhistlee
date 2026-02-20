import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Package, CheckSquare,
  Users, Settings, LogOut
} from "lucide-react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');

  .sb-root {
    width: 260px;
    height: 100vh;
    display: flex;
    flex-direction: column;
    font-family: 'DM Sans', sans-serif;
    position: relative;
    overflow: hidden;
    background: #080c14;
    border-right: 1px solid rgba(255,255,255,0.04);
  }

  /* Ambient glow background */
  .sb-root::before {
    content: '';
    position: absolute;
    top: -80px; left: -80px;
    width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(99,102,241,0.18) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }
  .sb-root::after {
    content: '';
    position: absolute;
    bottom: -60px; right: -60px;
    width: 220px; height: 220px;
    background: radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
  }

  /* ── Logo ── */
  .sb-logo {
    padding: 28px 22px 20px;
    display: flex;
    align-items: center;
    gap: 12px;
    position: relative;
    z-index: 1;
  }
  .sb-logo-mark {
    width: 36px; height: 36px;
    border-radius: 10px;
    background: linear-gradient(135deg, #6366f1, #a855f7);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 1rem;
    color: #fff;
    box-shadow: 0 4px 16px rgba(99,102,241,0.45);
    flex-shrink: 0;
    position: relative;
  }
  .sb-logo-mark::after {
    content: '';
    position: absolute;
    inset: -1px;
    border-radius: 11px;
    background: linear-gradient(135deg, rgba(255,255,255,0.2), transparent);
    pointer-events: none;
  }
  .sb-logo-text {
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 1.1rem;
    color: #f1f5f9;
    letter-spacing: -0.02em;
  }
  .sb-logo-text span {
    color: #818cf8;
  }

  /* ── Divider ── */
  .sb-divider {
    height: 1px;
    margin: 0 22px 16px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
    position: relative; z-index: 1;
  }

  /* ── Section Label ── */
  .sb-section-label {
    font-size: 0.62rem;
    font-weight: 600;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: rgba(148,163,184,0.45);
    padding: 0 22px;
    margin-bottom: 6px;
    position: relative; z-index: 1;
  }

  /* ── Nav ── */
  .sb-nav {
    padding: 0 12px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    flex: 1;
    position: relative; z-index: 1;
  }

  .sb-link {
    display: flex;
    align-items: center;
    gap: 11px;
    padding: 10px 12px;
    border-radius: 9px;
    text-decoration: none;
    color: rgba(148,163,184,0.75);
    font-size: 0.875rem;
    font-weight: 400;
    transition: all 0.2s ease;
    position: relative;
    overflow: hidden;
    animation: slideIn 0.4s ease both;
  }

  @keyframes slideIn {
    from { opacity: 0; transform: translateX(-12px); }
    to   { opacity: 1; transform: translateX(0); }
  }

  .sb-link:nth-child(1) { animation-delay: 0.05s; }
  .sb-link:nth-child(2) { animation-delay: 0.1s; }
  .sb-link:nth-child(3) { animation-delay: 0.15s; }
  .sb-link:nth-child(4) { animation-delay: 0.2s; }

  .sb-link:hover {
    color: #e2e8f0;
    background: rgba(255,255,255,0.05);
  }
  .sb-link:hover .sb-link-icon {
    color: #818cf8;
    transform: scale(1.1);
  }

  /* Active state injected via inline style from NavLink,
     but we define the class for manual active override */
  .sb-link.active-link {
    color: #fff;
    background: linear-gradient(135deg, rgba(99,102,241,0.25), rgba(168,85,247,0.12));
    border: 1px solid rgba(99,102,241,0.2);
    font-weight: 500;
  }
  .sb-link.active-link .sb-link-icon {
    color: #818cf8;
  }
  .sb-link.active-link::before {
    content: '';
    position: absolute;
    left: 0; top: 20%; bottom: 20%;
    width: 3px;
    background: linear-gradient(180deg, #6366f1, #a855f7);
    border-radius: 0 3px 3px 0;
  }

  .sb-link-icon {
    flex-shrink: 0;
    transition: color 0.2s, transform 0.2s;
    color: rgba(100,116,139,0.8);
  }

  .sb-link-name { flex: 1; }

  .sb-badge {
    font-size: 0.65rem;
    font-weight: 600;
    padding: 2px 7px;
    border-radius: 20px;
    background: linear-gradient(135deg, #6366f1, #a855f7);
    color: #fff;
    box-shadow: 0 2px 8px rgba(99,102,241,0.4);
  }

  /* ── User Card ── */
  .sb-user-card {
    margin: 0 12px 12px;
    padding: 12px;
    border-radius: 10px;
    background: rgba(255,255,255,0.03);
    border: 1px solid rgba(255,255,255,0.06);
    display: flex;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    transition: background 0.2s;
    position: relative; z-index: 1;
  }
  .sb-user-card:hover { background: rgba(255,255,255,0.06); }
  .sb-user-avatar {
    width: 34px; height: 34px;
    border-radius: 8px;
    background: linear-gradient(135deg, #6366f1, #a855f7);
    display: flex; align-items: center; justify-content: center;
    font-family: 'Syne', sans-serif;
    font-weight: 700;
    font-size: 0.75rem;
    color: #fff;
    flex-shrink: 0;
  }
  .sb-user-name { font-size: 0.825rem; font-weight: 500; color: #e2e8f0; }
  .sb-user-role { font-size: 0.7rem; color: rgba(148,163,184,0.5); margin-top: 1px; }
  .sb-user-chevron { margin-left: auto; color: rgba(100,116,139,0.5); font-size: 0.7rem; }

  /* ── Footer ── */
  .sb-footer {
    padding: 0 12px 16px;
    display: flex;
    flex-direction: column;
    gap: 2px;
    position: relative; z-index: 1;
  }
  .sb-footer-divider {
    height: 1px;
    margin: 0 10px 12px;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.06), transparent);
  }
  .sb-footer-btn {
    display: flex;
    align-items: center;
    gap: 11px;
    width: 100%;
    padding: 9px 12px;
    border: none;
    background: none;
    color: rgba(100,116,139,0.7);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem;
    border-radius: 8px;
    cursor: pointer;
    transition: all 0.2s;
    text-align: left;
  }
  .sb-footer-btn:hover {
    background: rgba(255,255,255,0.04);
    color: #94a3b8;
  }
  .sb-footer-btn.logout:hover {
    background: rgba(239,68,68,0.08);
    color: #f87171;
  }
  .sb-footer-btn svg { flex-shrink: 0; }
`;

const navItems = [
  { name: "Dashboard", to: "/dashboard", icon: LayoutDashboard, badge: null },
  { name: "Products",  to: "/products",  icon: Package,         badge: "4" },
  { name: "Tasks",     to: "/tasks",     icon: CheckSquare,     badge: null },
  { name: "Teams",     to: "/teams",     icon: Users,           badge: null },
];

export default function Sidebar() {
  const [hovered, setHovered] = useState(null);

  return (
    <>
      <style>{styles}</style>
      <div className="sb-root">

        {/* Logo */}
        <div className="sb-logo">
          <div className="sb-logo-mark">H</div>
          <span className="sb-logo-text">Hub<span>Central</span></span>
        </div>

        <div className="sb-divider" />

        {/* Nav */}
        <p className="sb-section-label">Menu</p>
        <nav className="sb-nav">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.to}
                className={({ isActive }) =>
                  `sb-link${isActive ? " active-link" : ""}`
                }
                style={{ animationDelay: `${navItems.indexOf(item) * 0.05 + 0.05}s` }}
                onMouseEnter={() => setHovered(item.name)}
                onMouseLeave={() => setHovered(null)}
              >
                <span className="sb-link-icon">
                  <Icon size={17} />
                </span>
                <span className="sb-link-name">{item.name}</span>
                {item.badge && (
                  <span className="sb-badge">{item.badge}</span>
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* User card */}
        <div className="sb-user-card">
          <div className="sb-user-avatar">AK</div>
          <div>
            <div className="sb-user-name">Alex Kim</div>
            <div className="sb-user-role">Admin</div>
          </div>
          <span className="sb-user-chevron">⌄</span>
        </div>

        {/* Footer */}
        <div className="sb-footer">
          <div className="sb-footer-divider" />
          <button className="sb-footer-btn">
            <Settings size={15} /> Settings
          </button>
          <button className="sb-footer-btn logout">
            <LogOut size={15} /> Logout
          </button>
        </div>

      </div>
    </>
  );
}