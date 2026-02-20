import { useState } from "react";
import {
  Search, Plus, Filter, MoreHorizontal,
  TrendingUp, TrendingDown, Package,
  Star, Edit2, Trash2, Eye, Grid, List
} from "lucide-react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #080c14;
    --surface: #0d1220;
    --surface2: #111827;
    --surface3: #1a2235;
    --border: rgba(255,255,255,0.06);
    --border2: rgba(255,255,255,0.1);
    --indigo: #6366f1;
    --indigo-dim: rgba(99,102,241,0.15);
    --purple: #a855f7;
    --text: #f1f5f9;
    --muted: #64748b;
    --muted2: #94a3b8;
    --green: #10b981;
    --green-dim: rgba(16,185,129,0.12);
    --red: #f43f5e;
    --red-dim: rgba(244,63,94,0.12);
    --amber: #f59e0b;
    --amber-dim: rgba(245,158,11,0.12);
  }

  .prod-root {
    min-height: 100vh;
    background: var(--bg);
    font-family: 'DM Sans', sans-serif;
    color: var(--text);
    position: relative;
    overflow-x: hidden;
    height: 89vh;
  }

  /* Ambient glows */
  .prod-root::before {

    content: '';
    position: fixed;
    top: -100px; right: -100px;
    width: 500px; height: 500px;
    background: radial-gradient(circle, rgba(99,102,241,0.08) 0%, transparent 65%);
    pointer-events: none; z-index: 0;
  }

  /* ── Top Bar ── */
  .prod-topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 1.5rem 2.5rem;
    border-bottom: 1px solid var(--border);
    background: rgba(8,12,20,0.8);
    backdrop-filter: blur(12px);
    position: sticky; top: 0; z-index: 20;
    animation: fadeDown 0.4s ease both;
  }
  @keyframes fadeDown {
    from { opacity: 0; transform: translateY(-10px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes scaleIn {
    from { opacity: 0; transform: scale(0.96); }
    to   { opacity: 1; transform: scale(1); }
  }

  .prod-title-group h1 {
    font-family: 'Syne', sans-serif;
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--text);
    letter-spacing: -0.02em;
  }
  .prod-title-group p {
    font-size: 0.78rem;
    color: var(--muted);
    margin-top: 2px;
  }

  .topbar-actions { display: flex; align-items: center; gap: 0.75rem; }

  .search-wrap {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 0.5rem 0.9rem;
    font-size: 0.825rem;
    color: var(--muted);
    width: 220px;
    transition: border-color 0.2s, width 0.3s;
  }
  .search-wrap:focus-within {
    border-color: var(--indigo);
    width: 260px;
    color: var(--text);
  }
  .search-wrap input {
    background: none; border: none; outline: none;
    color: var(--text); font-family: 'DM Sans', sans-serif;
    font-size: 0.825rem; width: 100%;
  }
  .search-wrap input::placeholder { color: var(--muted); }

  .btn-icon {
    width: 36px; height: 36px;
    border-radius: 8px;
    background: var(--surface);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--muted);
    transition: all 0.2s;
  }
  .btn-icon:hover { border-color: var(--border2); color: var(--text); background: var(--surface2); }
  .btn-icon.active { border-color: var(--indigo); color: var(--indigo); background: var(--indigo-dim); }

  .btn-primary {
    display: flex; align-items: center; gap: 7px;
    padding: 0.5rem 1rem;
    background: linear-gradient(135deg, var(--indigo), var(--purple));
    border: none; border-radius: 8px;
    color: #fff; font-family: 'DM Sans', sans-serif;
    font-size: 0.85rem; font-weight: 500;
    cursor: pointer;
    box-shadow: 0 4px 16px rgba(99,102,241,0.3);
    transition: all 0.2s;
  }
  .btn-primary:hover { opacity: 0.9; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(99,102,241,0.4); }
  .btn-primary:active { transform: translateY(0); }

  /* ── Stats Row ── */
  .stats-row {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1rem;
    padding: 1.5rem 2.5rem;
    position: relative; z-index: 1;
    animation: fadeUp 0.5s ease 0.1s both;
  }
  .stat-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 1.2rem 1.4rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    transition: border-color 0.2s, transform 0.2s;
    cursor: default;
    position: relative; overflow: hidden;
  }
  .stat-card::after {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--stat-color, var(--indigo)), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .stat-card:hover { border-color: rgba(255,255,255,0.1); transform: translateY(-2px); }
  .stat-card:hover::after { opacity: 1; }
  .stat-icon-wrap {
    width: 42px; height: 42px; border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }
  .stat-label { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.08em; color: var(--muted); }
  .stat-value { font-family: 'Syne', sans-serif; font-size: 1.5rem; font-weight: 700; line-height: 1.1; margin: 2px 0; }
  .stat-change {
    font-size: 0.72rem; display: flex; align-items: center; gap: 3px;
  }
  .up { color: var(--green); }
  .down { color: var(--red); }

  /* ── Filter / View Bar ── */
  .filter-bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 2.5rem 1rem;
    position: relative; z-index: 1;
    animation: fadeUp 0.5s ease 0.2s both;
  }
  .category-tabs { display: flex; gap: 0.4rem; flex-wrap: wrap; }
  .cat-tab {
    padding: 0.4rem 1rem;
    border-radius: 20px;
    font-size: 0.8rem;
    font-weight: 500;
    cursor: pointer;
    border: 1px solid var(--border);
    background: none;
    color: var(--muted);
    font-family: 'DM Sans', sans-serif;
    transition: all 0.2s;
  }
  .cat-tab:hover { border-color: var(--border2); color: var(--muted2); }
  .cat-tab.active {
    background: var(--indigo-dim);
    border-color: var(--indigo);
    color: #a5b4fc;
  }

  .view-toggle { display: flex; gap: 4px; }

  /* ── Product Grid ── */
  .prod-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
    gap: 1rem;
    padding: 0 2.5rem 2.5rem;
    position: relative; z-index: 1;
  }

  .prod-card {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 14px;
    overflow: hidden;
    transition: border-color 0.25s, transform 0.25s, box-shadow 0.25s;
    animation: scaleIn 0.4s ease both;
    cursor: default;
  }
  .prod-card:hover {
    border-color: rgba(99,102,241,0.3);
    transform: translateY(-4px);
    box-shadow: 0 12px 40px rgba(0,0,0,0.4), 0 0 0 1px rgba(99,102,241,0.1);
  }

  .prod-card-img {
    height: 160px;
    position: relative;
    display: flex; align-items: center; justify-content: center;
    font-size: 3.5rem;
    overflow: hidden;
  }
  .prod-card-img::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0; right: 0;
    height: 60px;
    background: linear-gradient(to top, var(--surface), transparent);
  }

  .prod-card-badges {
    position: absolute;
    top: 10px; left: 10px;
    display: flex; gap: 5px; z-index: 1;
  }
  .badge-pill {
    font-size: 0.62rem;
    font-weight: 600;
    padding: 3px 8px;
    border-radius: 20px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }
  .badge-new { background: var(--indigo-dim); border: 1px solid rgba(99,102,241,0.3); color: #a5b4fc; }
  .badge-hot { background: var(--red-dim); border: 1px solid rgba(244,63,94,0.3); color: #fda4af; }
  .badge-sale { background: var(--amber-dim); border: 1px solid rgba(245,158,11,0.3); color: #fcd34d; }

  .prod-card-actions-overlay {
    position: absolute;
    top: 10px; right: 10px;
    display: flex; gap: 5px;
    opacity: 0;
    transform: translateX(6px);
    transition: all 0.2s;
    z-index: 1;
  }
  .prod-card:hover .prod-card-actions-overlay { opacity: 1; transform: translateX(0); }
  .overlay-btn {
    width: 28px; height: 28px;
    border-radius: 6px;
    background: rgba(8,12,20,0.85);
    border: 1px solid var(--border2);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--muted2);
    transition: all 0.15s; backdrop-filter: blur(4px);
  }
  .overlay-btn:hover { color: var(--text); border-color: var(--indigo); }
  .overlay-btn.delete:hover { color: var(--red); border-color: var(--red); }

  .prod-card-body { padding: 1rem 1.1rem 1.1rem; }
  .prod-card-cat {
    font-size: 0.67rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--indigo);
    font-weight: 600;
    margin-bottom: 5px;
  }
  .prod-card-name {
    font-family: 'Syne', sans-serif;
    font-size: 0.975rem;
    font-weight: 600;
    color: var(--text);
    margin-bottom: 6px;
    line-height: 1.3;
  }
  .prod-card-meta {
    display: flex; align-items: center; gap: 0.5rem;
    margin-bottom: 10px;
  }
  .prod-stars { display: flex; gap: 1px; }
  .star-filled { color: var(--amber); }
  .star-empty { color: var(--surface3); }
  .prod-reviews { font-size: 0.72rem; color: var(--muted); }

  .prod-card-footer {
    display: flex; align-items: center; justify-content: space-between;
    padding-top: 10px;
    border-top: 1px solid var(--border);
  }
  .prod-price { font-family: 'Syne', sans-serif; font-size: 1.1rem; font-weight: 700; }
  .prod-old-price { font-size: 0.75rem; color: var(--muted); text-decoration: line-through; margin-left: 5px; }
  .prod-stock {
    font-size: 0.72rem;
    font-weight: 500;
    padding: 3px 8px;
    border-radius: 20px;
  }
  .in-stock { background: var(--green-dim); color: #6ee7b7; border: 1px solid rgba(16,185,129,0.2); }
  .low-stock { background: var(--amber-dim); color: #fcd34d; border: 1px solid rgba(245,158,11,0.2); }
  .out-stock { background: var(--red-dim); color: #fda4af; border: 1px solid rgba(244,63,94,0.2); }

  /* ── List View ── */
  .prod-list { padding: 0 2.5rem 2.5rem; position: relative; z-index: 1; display: flex; flex-direction: column; gap: 0.5rem; }
  .prod-list-header {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr 80px;
    padding: 0.6rem 1.2rem;
    font-size: 0.68rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: var(--muted);
    font-weight: 600;
  }
  .prod-list-row {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr 1fr 1fr 80px;
    align-items: center;
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 0.85rem 1.2rem;
    transition: border-color 0.2s, transform 0.15s;
    animation: fadeUp 0.3s ease both;
    cursor: default;
  }
  .prod-list-row:hover { border-color: rgba(99,102,241,0.25); transform: translateX(3px); }
  .list-prod-info { display: flex; align-items: center; gap: 0.75rem; }
  .list-emoji { font-size: 1.6rem; width: 44px; height: 44px; border-radius: 10px; background: var(--surface2); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .list-prod-name { font-weight: 500; font-size: 0.875rem; }
  .list-prod-id { font-size: 0.7rem; color: var(--muted); margin-top: 1px; }
  .list-cell { font-size: 0.85rem; }
  .list-actions { display: flex; gap: 6px; }
  .list-action-btn {
    width: 28px; height: 28px;
    border-radius: 6px;
    background: var(--surface2);
    border: 1px solid var(--border);
    display: flex; align-items: center; justify-content: center;
    cursor: pointer; color: var(--muted);
    transition: all 0.15s;
  }
  .list-action-btn:hover { color: var(--indigo); border-color: var(--indigo); }
  .list-action-btn.del:hover { color: var(--red); border-color: var(--red); }

  /* Pagination */
  .pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.4rem;
    padding: 1rem 0 2rem;
    position: relative; z-index: 1;
  }
  .page-btn {
    width: 34px; height: 34px;
    border-radius: 8px;
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--muted);
    font-family: 'DM Sans', sans-serif;
    font-size: 0.825rem;
    cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    transition: all 0.2s;
  }
  .page-btn:hover { border-color: var(--border2); color: var(--text); }
  .page-btn.active { background: var(--indigo-dim); border-color: var(--indigo); color: #a5b4fc; font-weight: 600; }

  @media (max-width: 900px) {
    .stats-row { grid-template-columns: repeat(2, 1fr); }
    .prod-grid { grid-template-columns: repeat(2, 1fr); padding: 0 1.5rem 1.5rem; }
    .prod-topbar { padding: 1rem 1.5rem; }
    .stats-row, .filter-bar { padding-left: 1.5rem; padding-right: 1.5rem; }
  }
  @media (max-width: 580px) {
    .stats-row { grid-template-columns: 1fr 1fr; }
    .prod-grid { grid-template-columns: 1fr; }
  }
`;

const PRODUCTS = [
  { id: "PRD-001", name: "Wireless Pro Headphones", category: "Electronics", emoji: "🎧", price: 249, oldPrice: 299, stock: "In Stock", rating: 4.8, reviews: 1240, badge: "hot", trend: true, trendVal: "+14%" },
  { id: "PRD-002", name: "Ergonomic Office Chair", category: "Furniture", emoji: "🪑", price: 499, oldPrice: null, stock: "Low Stock", rating: 4.5, reviews: 382, badge: "sale", trend: true, trendVal: "+6%" },
  { id: "PRD-003", name: "Smart Watch Series X", category: "Electronics", emoji: "⌚", price: 399, oldPrice: 449, stock: "In Stock", rating: 4.7, reviews: 2100, badge: "new", trend: true, trendVal: "+22%" },
  { id: "PRD-004", name: "Mechanical Keyboard TKL", category: "Electronics", emoji: "⌨️", price: 189, oldPrice: null, stock: "Out of Stock", rating: 4.6, reviews: 876, badge: null, trend: false, trendVal: "-3%" },
  { id: "PRD-005", name: "Standing Desk Electric", category: "Furniture", emoji: "🖥️", price: 699, oldPrice: 799, stock: "In Stock", rating: 4.4, reviews: 512, badge: "sale", trend: true, trendVal: "+9%" },
  { id: "PRD-006", name: "Noise Cancelling Pods", category: "Electronics", emoji: "🎵", price: 179, oldPrice: null, stock: "In Stock", rating: 4.3, reviews: 934, badge: "new", trend: true, trendVal: "+18%" },
  { id: "PRD-007", name: "Leather Laptop Bag", category: "Accessories", emoji: "💼", price: 129, oldPrice: 159, stock: "Low Stock", rating: 4.9, reviews: 428, badge: null, trend: false, trendVal: "-1%" },
  { id: "PRD-008", name: "4K Webcam Ultra", category: "Electronics", emoji: "📷", price: 219, oldPrice: null, stock: "In Stock", rating: 4.5, reviews: 665, badge: "new", trend: true, trendVal: "+11%" },
];

const CATS = ["All", "Electronics", "Furniture", "Accessories"];

const STATS = [
  { label: "Total Products", value: "1,284", icon: "📦", change: "+48 this month", up: true, color: "#6366f1", bg: "rgba(99,102,241,0.12)" },
  { label: "Total Revenue",  value: "$94.2K", icon: "💰", change: "+12.4% vs last month", up: true, color: "#10b981", bg: "rgba(16,185,129,0.12)" },
  { label: "Out of Stock",   value: "23",     icon: "⚠️", change: "Needs restock",       up: false, color: "#f43f5e", bg: "rgba(244,63,94,0.12)" },
  { label: "Avg. Rating",    value: "4.6 ★",  icon: "⭐", change: "+0.2 this quarter",   up: true, color: "#f59e0b", bg: "rgba(245,158,11,0.12)" },
];

function Stars({ rating }) {
  return (
    <div className="prod-stars">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={10} fill={i <= Math.round(rating) ? "#f59e0b" : "transparent"} className={i <= Math.round(rating) ? "star-filled" : "star-empty"} color={i <= Math.round(rating) ? "#f59e0b" : "#1a2235"} />
      ))}
    </div>
  );
}

function StockBadge({ stock }) {
  const cls = stock === "In Stock" ? "in-stock" : stock === "Low Stock" ? "low-stock" : "out-stock";
  return <span className={`prod-stock ${cls}`}>{stock}</span>;
}

export default function Product() {
  const [view, setView] = useState("grid");
  const [activeCat, setActiveCat] = useState("All");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const filtered = PRODUCTS.filter(p => {
    const matchCat = activeCat === "All" || p.category === activeCat;
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <>
      <style>{styles}</style>
      <div className="prod-root">

        {/* Topbar */}
        <div className="prod-topbar">
          <div className="prod-title-group">
            <h1>Products</h1>
            <p>{filtered.length} items found</p>
          </div>
          <div className="topbar-actions">
            <div className="search-wrap">
              <Search size={14} color="#64748b" />
              <input placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <button className="btn-icon" title="Filter"><Filter size={15} /></button>
            <button className="btn-primary"><Plus size={15} /> Add Product</button>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-row">
          {STATS.map((s, i) => (
            <div className="stat-card" key={s.label} style={{ "--stat-color": s.color, animationDelay: `${i * 0.07 + 0.1}s` }}>
              <div className="stat-icon-wrap" style={{ background: s.bg, fontSize: "1.3rem" }}>{s.icon}</div>
              <div>
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
                <div className={`stat-change ${s.up ? "up" : "down"}`}>
                  {s.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                  {s.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Filter bar */}
        <div className="filter-bar">
          <div className="category-tabs">
            {CATS.map(c => (
              <button key={c} className={`cat-tab ${activeCat === c ? "active" : ""}`} onClick={() => setActiveCat(c)}>{c}</button>
            ))}
          </div>
          <div className="view-toggle">
            <button className={`btn-icon ${view === "grid" ? "active" : ""}`} onClick={() => setView("grid")} title="Grid view"><Grid size={15} /></button>
            <button className={`btn-icon ${view === "list" ? "active" : ""}`} onClick={() => setView("list")} title="List view"><List size={15} /></button>
          </div>
        </div>

        {/* Grid view */}
        {view === "grid" && (
          <div className="prod-grid">
            {filtered.map((p, i) => (
              <div className="prod-card" key={p.id} style={{ animationDelay: `${i * 0.06 + 0.2}s` }}>
                <div className="prod-card-img" style={{ background: `linear-gradient(135deg, #0d1220, #111827)` }}>
                  <span style={{ fontSize: "4rem", filter: "drop-shadow(0 4px 12px rgba(0,0,0,0.5))", position: "relative", zIndex: 1 }}>{p.emoji}</span>
                  <div className="prod-card-badges">
                    {p.badge === "new"  && <span className="badge-pill badge-new">New</span>}
                    {p.badge === "hot"  && <span className="badge-pill badge-hot">Hot</span>}
                    {p.badge === "sale" && <span className="badge-pill badge-sale">Sale</span>}
                  </div>
                  <div className="prod-card-actions-overlay">
                    <button className="overlay-btn" title="View"><Eye size={12} /></button>
                    <button className="overlay-btn" title="Edit"><Edit2 size={12} /></button>
                    <button className="overlay-btn delete" title="Delete"><Trash2 size={12} /></button>
                  </div>
                </div>
                <div className="prod-card-body">
                  <div className="prod-card-cat">{p.category}</div>
                  <div className="prod-card-name">{p.name}</div>
                  <div className="prod-card-meta">
                    <Stars rating={p.rating} />
                    <span className="prod-reviews">{p.rating} ({p.reviews.toLocaleString()})</span>
                  </div>
                  <div className="prod-card-footer">
                    <div style={{ display: "flex", alignItems: "baseline" }}>
                      <span className="prod-price">${p.price}</span>
                      {p.oldPrice && <span className="prod-old-price">${p.oldPrice}</span>}
                    </div>
                    <StockBadge stock={p.stock} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* List view */}
        {view === "list" && (
          <div className="prod-list">
            <div className="prod-list-header">
              <span>Product</span><span>Category</span><span>Price</span><span>Stock</span><span>Trend</span><span>Actions</span>
            </div>
            {filtered.map((p, i) => (
              <div className="prod-list-row" key={p.id} style={{ animationDelay: `${i * 0.04 + 0.1}s` }}>
                <div className="list-prod-info">
                  <div className="list-emoji">{p.emoji}</div>
                  <div>
                    <div className="list-prod-name">{p.name}</div>
                    <div className="list-prod-id">{p.id}</div>
                  </div>
                </div>
                <div className="list-cell" style={{ color: "var(--muted2)" }}>{p.category}</div>
                <div className="list-cell">
                  <span style={{ fontWeight: 600 }}>${p.price}</span>
                  {p.oldPrice && <span style={{ fontSize: "0.72rem", color: "var(--muted)", textDecoration: "line-through", marginLeft: 5 }}>${p.oldPrice}</span>}
                </div>
                <div className="list-cell"><StockBadge stock={p.stock} /></div>
                <div className={`list-cell ${p.trend ? "up" : "down"}`} style={{ display: "flex", alignItems: "center", gap: 4, fontWeight: 500 }}>
                  {p.trend ? <TrendingUp size={13} /> : <TrendingDown size={13} />}{p.trendVal}
                </div>
                <div className="list-actions">
                  <button className="list-action-btn"><Eye size={13} /></button>
                  <button className="list-action-btn"><Edit2 size={13} /></button>
                  <button className="list-action-btn del"><Trash2 size={13} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="pagination">
          {[1,2,3,4,5].map(n => (
            <button key={n} className={`page-btn ${page === n ? "active" : ""}`} onClick={() => setPage(n)}>{n}</button>
          ))}
          <button className="page-btn" style={{ width: "auto", padding: "0 12px" }}>Next →</button>
        </div>

      </div>
    </>
  );
}