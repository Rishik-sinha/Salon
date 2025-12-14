import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaUser, FaHistory, FaCoins, FaCalendarCheck, FaGift } from "react-icons/fa";

const UserDashboard = () => {
  // Mock User Data
  const user = {
    name: "Rishik Sinha",
    email: "rishik@example.com",
    walletBalance: 120, // Live Coin Balance
  };

  // Mock Bookings
  const bookings = [
    { id: "BK001", service: "Classic Haircut", date: "12 Dec, 10:00 AM", salon: "Style Studio", price: "200", status: "Upcoming" },
    { id: "BK002", service: "Beard Trim", date: "05 Dec, 04:00 PM", salon: "Urban Clap", price: "150", status: "Completed" },
  ];

  // Mock Coin Claims (Amazon Orders)
  const claims = [
    { id: 1, orderId: "404-1234567", item: "Philips Trimmer", coins: "50", status: "Verified" },
    { id: 2, orderId: "404-9876543", item: "Beardo Oil", coins: "20", status: "Pending" },
  ];

  return (
    <div className="pt-24 min-h-screen bg-dark pb-20 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Profile Header */}
        <div className="flex flex-col md:flex-row items-center gap-6 mb-12 bg-[#1a1a1a] p-8 rounded-2xl border border-white/10">
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-orange-600 rounded-full flex items-center justify-center text-4xl text-white font-bold">
            {user.name.charAt(0)}
          </div>
          <div className="text-center md:text-left flex-1">
            <h1 className="text-3xl font-bold text-white">{user.name}</h1>
            <p className="text-gray-400">{user.email}</p>
          </div>
          <div className="bg-white/5 px-6 py-4 rounded-xl border border-white/10 text-center">
            <p className="text-gray-400 text-sm mb-1">Super Coin Balance</p>
            <div className="flex items-center justify-center gap-2 text-2xl font-bold text-yellow-500">
               <FaCoins /> {user.walletBalance}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Section 1: My Bookings */}
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
              <FaCalendarCheck className="text-primary text-xl" />
              <h2 className="text-xl font-bold text-white">My Appointments</h2>
            </div>
            
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="bg-white/5 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-white">{booking.service}</h3>
                    <p className="text-gray-400 text-xs">{booking.salon} • {booking.date}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full font-bold 
                      ${booking.status === "Upcoming" ? "bg-blue-500/20 text-blue-500" : "bg-green-500/20 text-green-500"}`}>
                      {booking.status}
                    </span>
                    <p className="text-white font-bold mt-1">₹{booking.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Reward History (Claims) */}
          <div className="bg-[#1a1a1a] border border-white/10 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
              <FaGift className="text-green-500 text-xl" />
              <h2 className="text-xl font-bold text-white">Coin Claim History</h2>
            </div>
            
            <div className="space-y-4">
              {claims.map((claim) => (
                <div key={claim.id} className="bg-white/5 p-4 rounded-xl flex justify-between items-center">
                  <div>
                    <h3 className="font-bold text-white">{claim.item}</h3>
                    <p className="text-gray-500 text-xs font-mono">Order: {claim.orderId}</p>
                  </div>
                  <div className="text-right">
                    <span className={`text-xs px-2 py-1 rounded-full font-bold 
                      ${claim.status === "Verified" ? "bg-green-500/20 text-green-500" : "bg-yellow-500/20 text-yellow-500"}`}>
                      {claim.status}
                    </span>
                    <p className="text-yellow-500 font-bold mt-1">+{claim.coins} Coins</p>
                  </div>
                </div>
              ))}
              
              <div className="mt-4 pt-4 border-t border-white/5 text-center">
                <Link to="/shop" className="text-primary text-sm hover:underline">
                    Claim more coins from Shop &rarr;
                </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserDashboard;