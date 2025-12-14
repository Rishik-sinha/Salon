import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaCalendarAlt, FaClock, FaCoins, FaCheckCircle } from "react-icons/fa";

const BookingModal = ({ isOpen, onClose, service }) => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [useCoins, setUseCoins] = useState(false);

  // Mock User Coin Balance
  const USER_COIN_BALANCE = 120;
  const COIN_DISCOUNT_VALUE = 50; // 50 Coins = ₹50 off

  if (!isOpen || !service) return null;

  const finalPrice = useCoins 
    ? parseInt(service.price) - COIN_DISCOUNT_VALUE 
    : parseInt(service.price);

  const handleBook = () => {
    setStep(2); // Move to Success Screen
    setTimeout(() => {
        setStep(1); // Reset
        onClose();
        alert("Booking Confirmed! Check your email.");
    }, 3000);
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      >
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-[#1a1a1a] border border-white/10 w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
        >
          {/* Header */}
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
            <h2 className="text-xl font-bold text-white">
                {step === 1 ? "Complete Your Booking" : "Booking Confirmed"}
            </h2>
            <button onClick={onClose} className="text-gray-400 hover:text-white">
              <FaTimes size={20} />
            </button>
          </div>

          <div className="p-6">
            {step === 1 ? (
              <>
                {/* Service Summary */}
                <div className="flex gap-4 mb-6">
                    <img src={service.image} alt={service.title} className="w-20 h-20 rounded-lg object-cover" />
                    <div>
                        <h3 className="text-lg font-bold text-white">{service.title}</h3>
                        <p className="text-gray-400 text-sm">{service.duration} • {service.category}</p>
                        <p className="text-primary font-bold mt-1">₹{service.price}</p>
                    </div>
                </div>

                {/* Date & Time Selection */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-gray-400 text-xs mb-2">Select Date</label>
                        <div className="relative">
                            <FaCalendarAlt className="absolute left-3 top-3 text-gray-500" />
                            <input 
                                type="date" 
                                className="w-full bg-black/50 border border-white/10 rounded-lg p-2 pl-10 text-white text-sm focus:border-primary outline-none"
                                onChange={(e) => setSelectedDate(e.target.value)}
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-gray-400 text-xs mb-2">Select Time</label>
                        <div className="relative">
                            <FaClock className="absolute left-3 top-3 text-gray-500" />
                            <select 
                                className="w-full bg-black/50 border border-white/10 rounded-lg p-2 pl-10 text-white text-sm focus:border-primary outline-none appearance-none"
                                onChange={(e) => setSelectedTime(e.target.value)}
                            >
                                <option>Select Slot</option>
                                <option>10:00 AM</option>
                                <option>11:00 AM</option>
                                <option>02:00 PM</option>
                                <option>04:00 PM</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Super Coin Redemption Logic */}
                <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 border border-yellow-500/30 rounded-xl p-4 mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <div className="flex items-center gap-2 text-yellow-500 font-bold">
                            <FaCoins /> <span>Super Coins</span>
                        </div>
                        <span className="text-xs text-gray-400">Balance: {USER_COIN_BALANCE}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-300">
                            Redeem <span className="text-white font-bold">50 Coins</span> for <span className="text-white font-bold">₹50 off</span>?
                        </p>
                        <button 
                            onClick={() => setUseCoins(!useCoins)}
                            className={`w-12 h-6 rounded-full p-1 transition-colors ${useCoins ? "bg-primary" : "bg-gray-600"}`}
                        >
                            <div className={`w-4 h-4 bg-white rounded-full transition-transform ${useCoins ? "translate-x-6" : "translate-x-0"}`} />
                        </button>
                    </div>
                </div>

                {/* Total & Pay Button */}
                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                    <div>
                        <p className="text-gray-400 text-sm">Total to Pay</p>
                        <p className="text-2xl font-bold text-white">₹{finalPrice}</p>
                    </div>
                    <button 
                        onClick={handleBook}
                        disabled={!selectedDate || !selectedTime}
                        className="bg-white text-black px-8 py-3 rounded-xl font-bold hover:bg-primary hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        Confirm Booking
                    </button>
                </div>
              </>
            ) : (
              // Success Step
              <div className="text-center py-10">
                <motion.div 
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6"
                >
                    <FaCheckCircle className="text-white text-4xl" />
                </motion.div>
                <h3 className="text-2xl font-bold text-white mb-2">Booking Successful!</h3>
                <p className="text-gray-400">
                    Your appointment for {selectedDate} at {selectedTime} is confirmed.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default BookingModal;