import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaUser, FaStore, FaShieldAlt, FaEnvelope, FaLock, FaArrowRight } from "react-icons/fa";

const Login = () => {
  const navigate = useNavigate();
  
  // State for Role and Mode
  const [role, setRole] = useState("customer"); // 'customer', 'vendor', 'admin'
  const [isSignup, setIsSignup] = useState(false);
  const [loading, setLoading] = useState(false);

  // Form State
  const [formData, setFormData] = useState({ email: "", password: "", name: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      // 1. Save to Local Storage
      const userData = {
        name: formData.name || "User",
        email: formData.email,
        role: role,
        isLoggedIn: true,
        loginTime: new Date().toISOString()
      };

      localStorage.setItem("currentUser", JSON.stringify(userData));
      localStorage.setItem("userRole", role);

      // 2. Redirect
      setLoading(false);
      if (role === "admin") navigate("/admin-dashboard");
      else if (role === "vendor") navigate("/vendor-dashboard");
      else navigate("/");
      
      window.location.reload(); 
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Decor (Subtle & Elegant) */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-[#EADCC4] rounded-full mix-blend-multiply filter blur-3xl opacity-30 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#ff8901] rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-x-1/3 translate-y-1/3"></div>

      {/* Main Container with Corner Animation */}
      <div className="group relative w-full max-w-4xl bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row min-h-[600px]">
        
        {/* === CORNER LINE ANIMATION (Matching Product/Service Cards) === */}
        {/* Top-Left */}
        <div className="absolute top-4 left-4 w-16 h-16 border-t-[4px] border-l-[4px] border-[#3A3430] opacity-50 transition-all duration-700 group-hover:w-[95%] group-hover:h-[95%] pointer-events-none z-20 rounded-tl-xl" />
        {/* Bottom-Right */}
        <div className="absolute bottom-4 right-4 w-16 h-16 border-b-[4px] border-r-[4px] border-[#3A3430] opacity-50 transition-all duration-700 group-hover:w-[95%] group-hover:h-[95%] pointer-events-none z-20 rounded-br-xl" />


        {/* ================= LEFT: LUXURY IMAGE ================= */}
        <div className="hidden md:block w-1/2 relative overflow-hidden bg-[#3A3430]">
           <img 
             src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=2070&auto=format&fit=crop" 
             alt="Luxury Spa" 
             className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[2s]"
           />
           <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-12 text-center z-10">
              <h2 className="text-5xl font-serif italic mb-6">Saloon</h2>
              <div className="w-12 h-[1px] bg-white/50 mb-6"></div>
              <p className="text-sm font-sans tracking-widest uppercase opacity-80 leading-relaxed">
                Unlock the world of <br/> premium grooming.
              </p>
           </div>
        </div>

        {/* ================= RIGHT: FORM SECTION ================= */}
        <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center relative z-10">
          
          {/* Role Selection */}
          <div className="flex bg-[#F5F5F5] p-1 rounded-full mb-10 w-full max-w-xs mx-auto shadow-inner">
             {[
               { id: "customer", icon: FaUser, label: "Client" },
               { id: "vendor", icon: FaStore, label: "Partner" },
               { id: "admin", icon: FaShieldAlt, label: "Admin" }
             ].map((item) => (
               <button
                 key={item.id}
                 onClick={() => {
                   setRole(item.id);
                   if (item.id === "admin") setIsSignup(false);
                 }}
                 className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all duration-300 ${
                   role === item.id 
                   ? "bg-[#3A3430] text-white shadow-lg transform scale-105" 
                   : "text-gray-400 hover:text-[#3A3430]"
                 }`}
               >
                 <item.icon /> {item.label}
               </button>
             ))}
          </div>

          {/* Header */}
          <div className="text-center mb-8">
            <h3 className="text-3xl font-serif text-[#3A3430] mb-2 italic">
              {role === "admin" ? "Admin Access" : (isSignup ? "Join the Club" : "Welcome Back")}
            </h3>
            <p className="text-gray-400 text-xs tracking-[0.2em] uppercase">
              {role === "admin" 
                ? "Secure Gateway" 
                : (isSignup ? "Start your journey" : "Enter your credentials")}
            </p>
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSubmit} className="space-y-5 max-w-xs mx-auto w-full">
             
             <AnimatePresence>
               {isSignup && role !== "admin" && (
                 <motion.div 
                   initial={{ height: 0, opacity: 0 }}
                   animate={{ height: "auto", opacity: 1 }}
                   exit={{ height: 0, opacity: 0 }}
                   className="relative"
                 >
                    <FaUser className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3A3430] text-xs" />
                    <input 
                      type="text" 
                      name="name"
                      required
                      placeholder="Full Name" 
                      className="w-full bg-[#F9F7F2] border border-transparent focus:border-[#3A3430] rounded-xl py-3 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-gray-400 text-[#3A3430]"
                      onChange={handleChange}
                    />
                 </motion.div>
               )}
             </AnimatePresence>

             <div className="relative">
                <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3A3430] text-xs" />
                <input 
                  type="email" 
                  name="email"
                  required
                  placeholder="Email Address" 
                  className="w-full bg-[#F9F7F2] border border-transparent focus:border-[#3A3430] rounded-xl py-3 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-gray-400 text-[#3A3430]"
                  onChange={handleChange}
                />
             </div>

             <div className="relative">
                <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-[#3A3430] text-xs" />
                <input 
                  type="password" 
                  name="password"
                  required
                  placeholder="Password" 
                  className="w-full bg-[#F9F7F2] border border-transparent focus:border-[#3A3430] rounded-xl py-3 pl-10 pr-4 text-sm outline-none transition-all placeholder:text-gray-400 text-[#3A3430]"
                  onChange={handleChange}
                />
             </div>

             <button 
               type="submit" 
               disabled={loading}
               className="w-full bg-[#3A3430] text-white rounded-xl py-3 text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#ff8901] transition-all duration-300 flex items-center justify-center gap-2 shadow-xl mt-6 disabled:opacity-70 group-hover:translate-x-1"
             >
               {loading ? "Authenticating..." : (isSignup ? "Register" : "Sign In")} 
               {!loading && <FaArrowRight />}
             </button>

          </form>

          {/* Toggle Link */}
          {role !== "admin" && (
            <div className="text-center mt-8">
              <button 
                onClick={() => setIsSignup(!isSignup)}
                className="text-gray-400 text-[10px] uppercase tracking-wider hover:text-[#ff8901] transition-colors border-b border-transparent hover:border-[#ff8901]"
              >
                {isSignup ? "Already have an account? Login" : "Don't have an account? Sign Up"}
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Login;