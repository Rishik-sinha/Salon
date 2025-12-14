import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// --- Assets ---
const IMG_1 = "https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=1000&auto=format&fit=crop"; // Salon Interior
const IMG_2 = "https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=800&auto=format&fit=crop"; // Stylist working

const AboutSection = () => {
  // Parallax Effect Hooks
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]); // Moves faster
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);   // Moves slower

  return (
    <section className="relative py-32 bg-white overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* ================= LEFT: TEXT CONTENT ================= */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="relative z-10"
          >
            {/* Tiny decoration line */}
            <div className="w-16 h-[2px] bg-[#ff8901] mb-6"></div>

            <h2 className="text-6xl md:text-7xl font-serif text-[#3A3430] mb-8 leading-none">
              The Art of <br />
              <span className="italic text-gray-400">Timeless Beauty.</span>
            </h2>

            <p className="text-gray-500 font-sans text-lg leading-relaxed mb-8">
              At <span className="font-bold text-[#3A3430]">Saloon</span>, we believe grooming is more than just a routine—it's a ritual. 
              Founded in 2025, we bridged the gap between premium local salons and high-end retail 
              products, creating a unified ecosystem for the modern individual.
            </p>

            <p className="text-gray-500 font-sans text-lg leading-relaxed mb-12">
              Whether you need a rejuvenating spa day or the finest organic serums delivered to your 
              doorstep, we ensure quality, luxury, and rewards in every interaction.
            </p>

            {/* Signature Area */}
            <div className="flex items-center gap-4">
               <div className="font-serif text-3xl text-[#3A3430] italic">Lazy developer</div>
               <div className="h-[1px] w-12 bg-gray-300"></div>
               <div className="text-xs font-bold uppercase tracking-widest text-gray-400">Founder</div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-3 gap-8 mt-16 border-t border-gray-100 pt-8">
                {[
                    { label: "Partner Salons", val: "50+" },
                    { label: "Happy Clients", val: "10k+" },
                    { label: "Years Service", val: "5+" }
                ].map((stat, i) => (
                    <div key={i}>
                        <h4 className="text-3xl font-bold text-[#3A3430] font-serif">{stat.val}</h4>
                        <p className="text-[10px] uppercase tracking-widest text-gray-400 mt-1">{stat.label}</p>
                    </div>
                ))}
            </div>
          </motion.div>


          {/* ================= RIGHT: PARALLAX IMAGES ================= */}
          <div className="relative h-[600px] w-full hidden lg:block">
             
             {/* Back Image (Large) - Moves Up */}
             <motion.div 
               style={{ y: y1 }}
               className="absolute top-0 right-0 w-[80%] h-[500px] overflow-hidden rounded-t-[100px] rounded-b-[10px] shadow-2xl z-0"
             >
                <img src={IMG_1} alt="Salon Interior" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#3A3430]/10"></div>
             </motion.div>

             {/* Front Image (Small Overlapping) - Moves Down */}
             <motion.div 
               style={{ y: y2 }}
               className="absolute bottom-0 left-0 w-[55%] h-[350px] overflow-hidden rounded-t-[10px] rounded-b-[80px] shadow-2xl z-10 border-8 border-white"
             >
                <img src={IMG_2} alt="Stylist" className="w-full h-full object-cover" />
             </motion.div>

             {/* Floating Badge Decor */}
             <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
               className="absolute top-1/2 left-1/4 w-24 h-24 border border-[#ff8901] rounded-full z-20 flex items-center justify-center bg-white/80 backdrop-blur-sm shadow-lg"
             >
                <span className="text-2xl">✨</span>
             </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;