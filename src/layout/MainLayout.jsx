import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function MainLayout() {
  return (
    <div style={{ display: "flex", height: "98vh" }}>
      <Sidebar />

      <div style={{ flex: 1, background: "#f3f4f6" }}>
        <Outlet />
      </div>
    </div>
  );
}
