import React from "react";
import { motion } from "framer-motion";
import { FaPhoneAlt } from "react-icons/fa";

// --- Assets ---
const MAIN_IMAGE = "https://imgs.search.brave.com/41h2g1Q5WIj2X5sc_QXK7KUJKDTKfcVpugzifEs9LsI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9iZWFy/ZGVkLW1hbi1pbWFn/ZS1hcy1zb21lYm9k/eS10cmltbWluZy1i/ZWFyZC15b3VuZy1n/cmV5LWJhY2tncm91/bmQtNDc5MzQ1NjEu/anBn";

const NaturalGrooming = () => {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* ================= LEFT SIDE: IMAGE COMPOSITION ================= */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
           {/* Main Image Container */}
           <div className="relative z-10 overflow-hidden bg-gray-100 pr-8 pb-8">
              <img 
                src={MAIN_IMAGE} 
                alt="Natural Products" 
                className="w-full h-auto object-cover shadow-xl"
              />
           </div>

           {/* --- DECORATIVE ELEMENTS --- */}
           
           {/* 1. Background Box (Offset Rectangle) */}
           <div className="absolute top-8 left-8 w-full h-full border-2 border-[#EADCC4] -z-0"></div>

           {/* 2. Circular "Natural" Badge */}
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
             className="absolute -top-12 -right-6 z-20 w-32 h-32 bg-white rounded-full shadow-lg flex items-center justify-center border border-gray-100"
           >
              <div className="relative w-full h-full">
                <svg viewBox="0 0 100 100" className="w-full h-full p-2">
                  <path id="badgePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                  <text fontSize="14" fontWeight="600" fill="#3A3430" letterSpacing="2px">
                    <textPath href="#badgePath" startOffset="0%">
                       100% NATURAL • ORGANIC •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl text-[#ff8901]">🌿</span>
                </div>
              </div>
           </motion.div>
        </motion.div>


        {/* ================= RIGHT SIDE: CONTENT ================= */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          className="pl-0 lg:pl-10 relative"
        >
          {/* Heading */}
          <h2 className="text-5xl md:text-6xl font-serif text-[#3A3430] mb-6 leading-tight">
            Paraben Free <br />
            <span className="italic text-[#ff8901]">Salon Products</span>
          </h2>

          {/* Subtitle */}
          <p className="text-gray-500 font-sans leading-relaxed mb-10 tracking-wide text-sm">
            IN NISL NISI SCELERISQUE EU IMPERDIET MASSA TINCIDUNT. EXPERIENCE THE PURITY OF NATURE WITH OUR EXCLUSIVE RANGE OF TOXIN-FREE ESSENTIALS.
          </p>

          {/* Two-Column List */}
          <div className="grid grid-cols-2 gap-y-4 gap-x-8 mb-12 font-serif text-[#3A3430]">
             {[
               "BB Cream", "Lotion", 
               "Cleanser", "Hair Serum", 
               "Face Scrub", "Hair Spray", 
               "Moisturizer", "Organic Shampoo"
             ].map((item, index) => (
               <div key={index} className="flex items-center gap-3 group">
                  {/* Diamond Bullet Point */}
                  <span className="w-2 h-2 border border-[#3A3430] rotate-45 group-hover:bg-[#ff8901] group-hover:border-[#ff8901] transition-colors"></span>
                  <span className="text-lg">{item}</span>
               </div>
             ))}
          </div>

          {/* Action Area */}
          <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
             <button className="bg-[#3A3430] text-white px-10 py-4 text-xs font-bold uppercase tracking-[0.2em] shadow-xl hover:bg-[#ff8901] transition-colors duration-300">
                Shop Now
             </button>

             <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center text-[#3A3430]">
                   <FaPhoneAlt />
                </div>
                <div>
                   <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Get Support</p>
                   <p className="text-lg font-serif text-[#3A3430]">+91 123-456-7890</p>
                </div>
             </div>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default NaturalGrooming;