import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import AuthLayout from "../layout/AuthLayout";
import Login from "../pages/auth/login";
import Dashboard from "../pages/admin/Dashboard";
import Product from "../pages/admin/Product";
import Task from "../pages/admin/Task";
import Team from "../pages/admin/Team";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Auth Routes (NO SIDEBAR) */}
        <Route element={<AuthLayout />}>
          <Route path="/" element={<Login />} />
        </Route>


        <Route path="/" element={<MainLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<Product />} />
          <Route path="tasks" element={<Task />} />
          <Route path="teams" element={<Team />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
