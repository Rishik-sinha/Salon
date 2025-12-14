import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import ServicesPage from "./pages/ServicesPage";
import ShopPage from "./pages/ShopPage";
import AuthPage from "./pages/AuthPage";
import VendorDashboard from "./pages/VendorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";
import About from "./pages/About";

const App = () => {
  const location = useLocation();
  const isDashboardRoute = location.pathname.startsWith("/vendor") || location.pathname.startsWith("/admin");

  return (
    // CHANGED: Removed 'bg-dark text-white'. Added 'bg-cream text-gray-800'
    <div className="bg-cream min-h-screen text-gray-800 font-sans selection:bg-beige selection:text-brown">
      
      {!isDashboardRoute && <Navbar />}
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<AuthPage />} />
        <Route path="/profile" element={<UserDashboard />} />
        <Route path="/vendor" element={<VendorDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        
      </Routes>

      {!isDashboardRoute && <Footer />}
    </div>
  );
};

export default App;