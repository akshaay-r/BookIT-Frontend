import { BrowserRouter, Routes, Route } from "react-router-dom";

// LANDING
import LandingPage from "../pages/LandingPage";

// AUTH
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";

// BUYER
import Home from "../pages/buyer/Home";
import Cart from "../pages/buyer/Cart";
import Orders from "../pages/buyer/Order";
import BuyerProfile from "../pages/buyer/Profile";

// SELLER
import SellerDashboard from "../pages/seller/SellerDashboard";

// ADMIN
import AdminDashboard from "../pages/admin/AdminDashboard";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* LANDING */}
        <Route path="/" element={<LandingPage />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* BUYER */}
        <Route path="/home" element={<Home />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/profile" element={<BuyerProfile />} />

        {/* SELLER */}
        <Route path="/seller/*" element={<SellerDashboard />} />

        {/* ADMIN */}
        <Route path="/admin/*" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
