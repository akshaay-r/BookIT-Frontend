import { Routes, Route } from "react-router-dom";
import DashboardLayout from "../../components/DashboardLayout";
import AddProduct from "./AddProduct";
import MyProducts from "./MyProduct";
import Profile from "./Profile";
import SellerHome from "./SellerHome";
import SellerOrders from "./SellerOrders";

const SELLER_MENU = [
  { label: "Overview", path: "/seller", icon: "dashboard", end: true },
  { label: "Orders", path: "/seller/orders", icon: "orders" },
  { label: "My Products", path: "/seller/products", icon: "products" },
  { label: "Add Product", path: "/seller/add", icon: "add" },
  { label: "Profile", path: "/seller/profile", icon: "profile" },
];

export default function SellerDashboard() {
  return (
    <DashboardLayout
      title="Seller Panel"
      menu={SELLER_MENU}
      accentColor="#7C3AED"
    >
      <Routes>
        <Route index element={<SellerHome />} />
        <Route path="orders" element={<SellerOrders />} />
        <Route path="products" element={<MyProducts />} />
        <Route path="add" element={<AddProduct />} />
        <Route path="profile" element={<Profile />} />
      </Routes>
    </DashboardLayout>
  );
}
