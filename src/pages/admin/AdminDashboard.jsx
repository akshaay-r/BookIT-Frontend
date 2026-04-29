import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import AdminHome from "./AdminHome";
import Products from "./Products";
import Users from "./Users";

const ADMIN_MENU = [
  { label: "Overview", path: "/admin", icon: "dashboard", end: true },
  { label: "Users", path: "/admin/users", icon: "users" },
  { label: "Products", path: "/admin/products", icon: "products" },
];

export default function AdminDashboard() {
  return (
    <DashboardLayout
      title="Admin Panel"
      menu={ADMIN_MENU}
      accentColor="#EF4444"
    >
      <Routes>
        <Route index element={<AdminHome />} />
        <Route path="users" element={<Users />} />
        <Route path="products" element={<Products />} />
      </Routes>
    </DashboardLayout>
  );
}
