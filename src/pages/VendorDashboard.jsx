import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
  FaHome, FaCut, FaCalendarCheck, FaWallet, FaUserCog, FaSignOutAlt, 
  FaBell, FaShoppingBag, FaPlus, FaCheck, FaTimes, FaMapMarkerAlt, FaClock, FaTrash 
} from "react-icons/fa";

// --- 1. SERVICES TAB ---
const ServicesView = () => {
  const [services, setServices] = useState([
    { id: 1, name: "Classic Haircut", price: "200", duration: "30 min" },
    { id: 2, name: "Beard Trim", price: "150", duration: "20 min" },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newService, setNewService] = useState({ name: "", price: "", duration: "" });

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newService.name || !newService.price) return;
    setServices([...services, { id: services.length + 1, ...newService }]);
    setNewService({ name: "", price: "", duration: "" });
    setShowAddModal(false);
  };

  const handleDelete = (id) => {
    setServices(services.filter(s => s.id !== id));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-serif italic text-[#3A3430]">Service Menu</h3>
        <button 
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 bg-[#3A3430] text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-[#ff8901] transition-colors shadow-lg"
        >
          <FaPlus /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <div key={service.id} className="relative group bg-white p-6 shadow-sm border border-[#EADCC4] hover:shadow-xl transition-all">
            {/* Frame Animation */}
            <div className="absolute top-0 left-0 w-full h-full border border-[#3A3430] opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none scale-95 group-hover:scale-100 duration-500" />
            
            <div className="flex justify-between items-start mb-4">
              <div>
                <h4 className="font-serif text-xl text-[#3A3430] font-bold">{service.name}</h4>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-1">{service.duration}</p>
              </div>
              <p className="text-[#ff8901] font-serif font-bold text-xl">₹{service.price}</p>
            </div>
            
            <button 
              onClick={() => handleDelete(service.id)}
              className="w-full mt-2 py-2 text-[10px] font-bold uppercase tracking-widest text-red-400 hover:text-red-600 border-t border-gray-100"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      {/* MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-[#3A3430]/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white p-8 w-full max-w-md shadow-2xl relative border-t-4 border-[#3A3430]">
            <h3 className="text-2xl font-serif italic mb-6 text-[#3A3430]">Add New Service</h3>
            <form onSubmit={handleAddService} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Service Name</label>
                <input 
                  type="text" 
                  className="w-full bg-[#F9F7F2] border-b border-[#3A3430] p-2 outline-none text-[#3A3430]"
                  value={newService.name}
                  onChange={(e) => setNewService({...newService, name: e.target.value})}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Price (₹)</label>
                  <input 
                    type="number" 
                    className="w-full bg-[#F9F7F2] border-b border-[#3A3430] p-2 outline-none text-[#3A3430]"
                    value={newService.price}
                    onChange={(e) => setNewService({...newService, price: e.target.value})}
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Duration</label>
                  <input 
                    type="text" 
                    className="w-full bg-[#F9F7F2] border-b border-[#3A3430] p-2 outline-none text-[#3A3430]"
                    value={newService.duration}
                    onChange={(e) => setNewService({...newService, duration: e.target.value})}
                    required
                  />
                </div>
              </div>
              <div className="flex gap-3 mt-8">
                <button type="button" onClick={() => setShowAddModal(false)} className="flex-1 py-3 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-[#3A3430]">Cancel</button>
                <button type="submit" className="flex-1 bg-[#3A3430] text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-[#ff8901]">Add Service</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- 2. BOOKINGS TAB ---
const BookingsView = () => {
  const [bookings, setBookings] = useState([
    { id: "#BK001", customer: "Rahul Kumar", service: "Haircut", time: "10:00 AM", status: "Pending" },
    { id: "#BK002", customer: "Amit Singh", service: "Beard Trim", time: "11:30 AM", status: "Completed" },
  ]);

  const handleStatus = (id, newStatus) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: newStatus } : b));
  };

  return (
    <div className="bg-white shadow-sm border border-[#EADCC4] p-6">
      <h3 className="text-xl font-serif italic text-[#3A3430] mb-6">Appointment Manager</h3>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="text-gray-400 text-[10px] uppercase tracking-widest border-b border-gray-100">
            <th className="pb-4">Customer</th>
            <th className="pb-4">Service</th>
            <th className="pb-4">Time</th>
            <th className="pb-4">Status</th>
            <th className="pb-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="text-sm text-[#3A3430]">
          {bookings.map((booking) => (
            <tr key={booking.id} className="border-b border-gray-50 hover:bg-[#F9F7F2] transition-colors">
              <td className="py-4 font-bold font-serif">{booking.customer}</td>
              <td className="py-4 text-gray-500">{booking.service}</td>
              <td className="py-4 font-mono text-xs">{booking.time}</td>
              <td className="py-4">
                <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider 
                  ${booking.status === "Completed" ? "bg-green-100 text-green-700" : 
                    booking.status === "Pending" ? "bg-yellow-100 text-yellow-700" : "bg-red-100 text-red-700"}`}>
                  {booking.status}
                </span>
              </td>
              <td className="py-4 text-right">
                {booking.status === "Pending" && (
                  <div className="flex justify-end gap-2">
                    <button onClick={() => handleStatus(booking.id, "Completed")} className="text-green-600 hover:scale-110 transition-transform"><FaCheck /></button>
                    <button onClick={() => handleStatus(booking.id, "Cancelled")} className="text-red-600 hover:scale-110 transition-transform"><FaTimes /></button>
                  </div>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// --- 3. SETTINGS TAB (NEWLY ADDED) ---
const SettingsView = () => {
  return (
    <div className="bg-white border border-[#EADCC4] p-8 max-w-2xl relative">
      {/* Corner Lines */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-[#3A3430]" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-[#3A3430]" />

      <h3 className="text-2xl font-serif italic text-[#3A3430] mb-8">Shop Configuration</h3>
      
      <form className="space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative">
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Shop Name</label>
            <input type="text" defaultValue="Style Studio" className="w-full bg-[#F9F7F2] border-b border-[#EADCC4] focus:border-[#3A3430] py-2 outline-none transition-colors text-[#3A3430] font-serif" />
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Owner Name</label>
            <input type="text" defaultValue="Rishik Sinha" className="w-full bg-[#F9F7F2] border-b border-[#EADCC4] focus:border-[#3A3430] py-2 outline-none transition-colors text-[#3A3430]" />
          </div>
        </div>

        <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Location / Address</label>
            <div className="relative flex items-center">
                <FaMapMarkerAlt className="text-gray-400 mr-2" />
                <input type="text" defaultValue="123, Tech Park, Patna" className="w-full bg-[#F9F7F2] border-b border-[#EADCC4] focus:border-[#3A3430] py-2 outline-none transition-colors text-[#3A3430]" />
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Opening Time</label>
            <div className="relative flex items-center">
                <FaClock className="text-gray-400 mr-2" />
                <input type="time" defaultValue="09:00" className="w-full bg-[#F9F7F2] border-b border-[#EADCC4] focus:border-[#3A3430] py-2 outline-none transition-colors text-[#3A3430]" />
            </div>
          </div>
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-2">Closing Time</label>
            <div className="relative flex items-center">
                <FaClock className="text-gray-400 mr-2" />
                <input type="time" defaultValue="21:00" className="w-full bg-[#F9F7F2] border-b border-[#EADCC4] focus:border-[#3A3430] py-2 outline-none transition-colors text-[#3A3430]" />
            </div>
          </div>
        </div>

        <button className="bg-[#3A3430] hover:bg-[#ff8901] text-white px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all shadow-lg mt-4">
          Save Changes
        </button>
      </form>
    </div>
  );
};

// --- 4. DASHBOARD MAIN ---
const VendorDashboard = () => {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const navigate = useNavigate();

  // === LOGOUT LOGIC ===
  const handleLogout = () => {
    localStorage.removeItem("currentUser");
    localStorage.removeItem("userRole");
    window.dispatchEvent(new Event("authChange")); // Notify Navbar
    navigate("/");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "My Services": return <ServicesView />;
      case "Bookings": return <BookingsView />;
      case "Settings": return <SettingsView />; // Render Settings Here
      default:
        return (
          <>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {[
                  { title: "Total Revenue", value: "₹12,500", icon: <FaWallet />, color: "text-green-600" },
                  { title: "Bookings Today", value: "8", icon: <FaCalendarCheck />, color: "text-blue-600" },
                  { title: "Active Services", value: "12", icon: <FaCut />, color: "text-purple-600" },
                  { title: "Profile Visits", value: "150", icon: <FaUserCog />, color: "text-orange-600" },
                ].map((stat, index) => (
                  <div key={index} className="bg-white p-6 shadow-sm border-l-4 border-[#3A3430] flex items-center gap-4">
                    <div className={`text-2xl ${stat.color}`}>{stat.icon}</div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{stat.title}</p>
                      <h3 className="text-2xl font-serif text-[#3A3430] font-bold">{stat.value}</h3>
                    </div>
                  </div>
                ))}
            </div>
            <BookingsView />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F9F7F2] flex font-sans text-[#3A3430]">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-[#EADCC4] flex flex-col fixed h-full z-10">
        <div className="p-8 border-b border-[#EADCC4]">
          <h1 className="text-2xl font-serif font-bold italic">
            SAL<span className="text-[#ff8901]">OON</span>
            <span className="block text-[10px] font-sans font-bold uppercase tracking-widest text-gray-400 mt-1">Vendor Partner</span>
          </h1>
        </div>
        <nav className="flex-1 p-6 space-y-2">
          {["Dashboard", "My Services", "Bookings", "Settings", "Shop for Salon"].map((item) => (
            <button
              key={item}
              onClick={() => item === "Shop for Salon" ? navigate("/shop") : setActiveTab(item)}
              className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest transition-all ${
                activeTab === item 
                ? "bg-[#3A3430] text-white shadow-lg" 
                : "text-gray-400 hover:bg-[#F9F7F2] hover:text-[#3A3430]"
              }`}
            >
              {item === "Dashboard" && <FaHome />}
              {item === "My Services" && <FaCut />}
              {item === "Bookings" && <FaCalendarCheck />}
              {item === "Settings" && <FaUserCog />}
              {item === "Shop for Salon" && <FaShoppingBag />}
              {item}
            </button>
          ))}
        </nav>
        <div className="p-6 border-t border-[#EADCC4]">
          <button onClick={handleLogout} className="flex items-center gap-3 text-red-500 px-4 py-3 text-xs font-bold uppercase tracking-widest hover:bg-red-50 w-full text-left">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 ml-64 p-8 md:p-12">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h2 className="text-4xl font-serif italic text-[#3A3430]">{activeTab}</h2>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2">Manage your business</p>
          </div>
          <div className="w-10 h-10 bg-[#3A3430] rounded-full text-white flex items-center justify-center">
            <span className="font-serif italic">V</span>
          </div>
        </header>
        {renderContent()}
      </main>
    </div>
  );
};

export default VendorDashboard;