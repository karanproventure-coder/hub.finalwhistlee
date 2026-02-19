import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div
      style={{
        width: "220px",
        background: "#1f2937",
        color: "white",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>PWMS</h2>

      <nav style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
        <Link style={linkStyle} to="/">Dashboard</Link>
        <Link style={linkStyle} to="/products">Products</Link>
        <Link style={linkStyle} to="/tasks">Tasks</Link>
        <Link style={linkStyle} to="/teams">Teams</Link>
      </nav>
    </div>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
};
