import React from "react";
import { motion } from "framer-motion";
import { FaAmazon, FaStar, FaCoins, FaCheck } from "react-icons/fa";

// --- Assets ---
// High-quality isolated product image
const PRODUCT_IMAGE = "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1887&auto=format&fit=crop";

const BestSeller = () => {
  return (
    <section className="py-24 bg-[#F9F7F2] overflow-hidden">
      <div className="max-w-[1200px] mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* ================= LEFT: PRODUCT IMAGE ================= */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative flex justify-center"
          >
            {/* Background Arch Shape */}
            <div className="absolute inset-0 bg-white rounded-t-[150px] rounded-b-[20px] shadow-sm transform scale-90 translate-y-4 -z-0"></div>
            
            {/* Image */}
            <div className="relative z-10 w-[80%] md:w-[60%]">
               <img 
                 src={PRODUCT_IMAGE} 
                 alt="Best Seller Cream" 
                 className="w-full h-auto object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
               />
               
               {/* Floating "Best Seller" Badge */}
               <div className="absolute top-4 -right-4 bg-[#3A3430] text-white text-[10px] font-bold px-4 py-2 uppercase tracking-widest shadow-lg">
                 #1 Best Seller
               </div>
            </div>
          </motion.div>


          {/* ================= RIGHT: PRODUCT DETAILS ================= */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {/* Title */}
            <h2 className="text-5xl font-serif text-[#3A3430] mb-2 italic">
              Anti-Age Face Cream
            </h2>
            
            {/* Price & Coins */}
            <div className="flex items-center gap-4 mb-6">
                
                
                {/* Coin Reward Tag */}
                <div className="flex items-center gap-1 bg-[#ff8901]/10 px-3 py-1 rounded-full border border-[#ff8901]/20">
                    <FaCoins className="text-[#ff8901] text-xs" />
                    <span className="text-xs font-bold text-[#3A3430] uppercase tracking-wide">
                        Earn 50 Coins
                    </span>
                </div>
            </div>

            {/* Star Rating */}
            <div className="flex gap-1 text-[#ff8901] mb-6 text-sm">
                {[...Array(5)].map((_, i) => (
                    <FaStar key={i} />
                ))}
                <span className="text-gray-400 ml-2 text-xs tracking-widest uppercase">(128 Reviews)</span>
            </div>

            {/* Description */}
            <p className="text-gray-500 font-sans leading-relaxed mb-8">
              Volutpat lacus laoreet non curabitur gravida arcu. Eget nulla facilisi etiam
              dignissim. Risus quis varius quam quisque id diam vel quam. Eleifend quam
              adipiscing vitae proin sagittis nisl rhoncus mattis rhoncus.
            </p>

            {/* Features List */}
            <div className="space-y-2 mb-10">
                {["In Stock", "Free Shipping", "Cruelty Free"].map((feature) => (
                    <div key={feature} className="flex items-center gap-2 text-xs font-bold text-[#3A3430] uppercase tracking-widest">
                        <FaCheck className="text-green-500" /> {feature}
                    </div>
                ))}
            </div>

            {/* === ACTION BUTTONS === */}
            <div className="flex items-center gap-4">
                {/* Buy On Amazon Button */}
                <a 
                  href="https://amazon.in" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 bg-[#3A3430] hover:bg-[#ff8901] text-white px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                   <FaAmazon className="text-lg" /> 
                   Buy on Amazon
                </a>

                {/* Wishlist / Secondary Action (Optional) */}
                <button className="w-12 h-12 border border-[#3A3430] flex items-center justify-center text-[#3A3430] hover:bg-[#3A3430] hover:text-white transition-colors">
                    <span className="text-xl">♡</span>
                </button>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default BestSeller;