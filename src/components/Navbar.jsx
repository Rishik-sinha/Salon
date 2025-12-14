import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaShoppingCart, FaUser, FaBars, FaTimes, FaSearch, FaSignOutAlt, FaTachometerAlt } from "react-icons/fa";

const Navbar = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState(null);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  // Helper to load user
  const loadUser = () => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) setUser(JSON.parse(storedUser));
    else setUser(null);
  };

  useEffect(() => {
    loadUser(); // Initial check

    // Listen for custom "authChange" event (Login/Logout)
    window.addEventListener("authChange", loadUser);
    
    // Scroll listener
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("authChange", loadUser);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userRole");
    
    // Dispatch event so Navbar updates immediately
    window.dispatchEvent(new Event("authChange"));
    
    setIsProfileOpen(false);
    navigate("/");
  };

  const getDashboardPath = () => {
    if (!user) return "/";
    if (user.role === "admin") return "/admin";
    if (user.role === "vendor") return "/vendor";
    return "/profile";
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed w-full z-50 transition-all duration-300 px-6 py-4 ${
        scrolled ? "bg-white/95 shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        <Link to="/" className="text-2xl font-serif font-bold text-[#3A3430]">
            SAL<span className="text-[#ff8901]">OON</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {["Home", "Services", "Shop", "About"].map((item) => (
            <Link 
              key={item} 
              to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
              className="text-gray-600 hover:text-[#3A3430] font-medium text-sm uppercase tracking-widest transition-colors"
            >
              {item}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-6">
          <button className="text-gray-600 hover:text-[#3A3430] transition-colors hidden md:block">
            <FaSearch />
          </button>

          <Link to="/shop" className="relative cursor-pointer group">
            <FaShoppingCart className="text-gray-600 hover:text-[#3A3430] transition-colors" />
            <span className="absolute -top-2 -right-2 bg-[#3A3430] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">0</span>
          </Link>
          
          {user ? (
            <div className="relative hidden md:block">
               <button 
                 onClick={() => setIsProfileOpen(!isProfileOpen)}
                 className="flex items-center gap-2 text-[#3A3430] hover:text-[#ff8901] transition-colors"
               >
                 <div className="w-8 h-8 rounded-full border border-[#3A3430] flex items-center justify-center bg-[#EADCC4]">
                    <span className="font-serif font-bold text-sm">
                        {user.name ? user.name.charAt(0).toUpperCase() : "U"}
                    </span>
                 </div>
               </button>

               <AnimatePresence>
                 {isProfileOpen && (
                   <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     exit={{ opacity: 0, y: 10 }}
                     className="absolute right-0 mt-4 w-48 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden py-2"
                   >
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-xs text-gray-400 uppercase tracking-wider">Signed in as</p>
                        <p className="text-sm font-bold text-[#3A3430] truncate">{user.name}</p>
                      </div>

                      <Link 
                        to={getDashboardPath()}
                        onClick={() => setIsProfileOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm text-gray-600 hover:bg-[#F9F7F2] hover:text-[#3A3430] transition-colors"
                      >
                        <FaTachometerAlt /> Dashboard
                      </Link>

                      <button 
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 text-sm text-red-500 hover:bg-red-50 transition-colors text-left"
                      >
                        <FaSignOutAlt /> Logout
                      </button>
                   </motion.div>
                 )}
               </AnimatePresence>
            </div>
          ) : (
            <Link to="/login" className="hidden md:block">
              <button className="text-white bg-[#3A3430] px-6 py-2 rounded-full font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all shadow-lg">
                  Login
              </button>
            </Link>
          )}

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#3A3430] text-2xl">
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100 overflow-hidden shadow-xl"
          >
            <div className="flex flex-col p-6 space-y-4">
              {["Home", "Services", "Shop", "About"].map((item) => (
                <Link 
                  key={item} 
                  to={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-gray-600 font-serif font-medium text-lg"
                >
                  {item}
                </Link>
              ))}
              
              {user ? (
                <>
                  <div className="h-[1px] bg-gray-100 my-2"></div>
                  <Link to={getDashboardPath()} onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-[#3A3430] font-bold">
                     <FaTachometerAlt /> My Dashboard
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-2 text-red-500 font-bold text-left">
                     <FaSignOutAlt /> Logout
                  </button>
                </>
              ) : (
                <Link to="/login" onClick={() => setIsOpen(false)} className="text-[#3A3430] font-bold text-lg">
                  Login / Signup
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;