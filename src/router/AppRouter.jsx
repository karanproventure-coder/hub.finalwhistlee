import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/Dashboard";
import Product from "../pages/Product";
import Task from "../pages/Task";
import Team from "../pages/Team";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Product />} />
          <Route path="tasks" element={<Task />} />
          <Route path="teams" element={<Team />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
