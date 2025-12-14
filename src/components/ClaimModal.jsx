import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaAmazon, FaCheckCircle } from "react-icons/fa";

const ClaimModal = ({ isOpen, onClose }) => {
  const [orderId, setOrderId] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // In the real backend, you would send this ID to your API
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setOrderId("");
      onClose();
      alert("Claim Submitted! Admin will verify within 24 hours.");
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      >
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          className="bg-[#1a1a1a] border border-white/10 w-full max-w-md rounded-2xl p-6 relative shadow-2xl shadow-primary/20"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          >
            <FaTimes size={20} />
          </button>

          {!isSubmitted ? (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 text-primary text-3xl">
                  <FaAmazon />
                </div>
                <h2 className="text-2xl font-bold text-white">Claim Your Coins</h2>
                <p className="text-gray-400 text-sm mt-2">
                  Paste your Amazon Order ID below to earn Super Coins.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm font-bold mb-2">
                    Amazon Order ID
                  </label>
                  <input 
                    type="text" 
                    required
                    placeholder="e.g., 404-1234567-1234567"
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg p-3 text-white focus:border-primary outline-none transition-colors"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full bg-gradient-to-r from-primary to-orange-600 text-white font-bold py-3 rounded-lg hover:shadow-lg hover:shadow-primary/25 transition-all"
                >
                  Submit for Verification
                </button>
              </form>
            </>
          ) : (
            <div className="text-center py-8">
              <FaCheckCircle className="text-green-500 text-5xl mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-white">Submission Received!</h3>
              <p className="text-gray-400 mt-2">
                We are verifying your order. Coins will be added to your wallet shortly.
              </p>
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ClaimModal;