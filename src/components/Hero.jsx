import React from "react";
import { motion } from "framer-motion";

// --- Assets ---
// Ensure this image works or replace with your own model image
const HERO_IMAGE_WOMAN = "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=2070&auto=format&fit=crop";

// Thumbnails
const THUMB_SPA = "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=300&auto=format&fit=crop";
const THUMB_PRODUCT = "https://images.unsplash.com/photo-1629198688000-71f23e745b6e?q=80&w=300&auto=format&fit=crop";
const THUMB_CREAM = "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?q=80&w=300&auto=format&fit=crop";

const Hero = () => {
  return (
    <section 
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden px-6 lg:px-16 pt-24 pb-12 bg-cream"
    >
      
      <div className="max-w-[1400px] w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
        
        {/* ================= LEFT SIDE: IMAGE & SHAPE ================= */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex justify-center lg:justify-end items-end h-[500px] lg:h-[750px]"
        >
           {/* The Beige Blob Shape */}
           <div className="absolute bottom-0 right-4 lg:right-16 w-[85%] md:w-[70%] h-[85%] rounded-t-full rounded-b-[40%] bg-beige -z-10"></div>

           {/* Model Image */}
           <div className="relative z-10 w-full max-w-md lg:max-w-lg h-fullxj flex items-end">
             <img 
               src={HERO_IMAGE_WOMAN} 
               alt="Glow Model" 
               className="w-full h-[90%] object-cover rounded-t-[10rem] rounded-b-[3rem] shadow-none" 
             />
           </div>

           {/* Circular Badge */}
           <div className="absolute -bottom-6 left-0 md:left-4 z-30 hidden md:block scale-75 lg:scale-100">
              <CircularBadge text="Beauty & Healthcare • Beauty & Healthcare •" />
           </div>
        </motion.div>


        {/* ================= RIGHT SIDE: TEXT ================= */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col justify-center items-start text-left pl-0 lg:pl-10"
        >
          {/* Headline */}
          <h1 className="font-serif text-brown leading-[1.15] mb-6">
            <span className="text-5xl md:text-7xl lg:text-[5.5rem] block font-normal">Nourish Your Face</span>
            <span className="text-5xl md:text-7xl lg:text-[5.5rem] block mt-1 font-normal">And Body.</span>
          </h1>
          
          {/* Paragraph */}
          <p className="text-base md:text-lg mb-10 leading-relaxed max-w-lg font-light text-[#6B6B6B] font-sans">
            Blandit aliquam etiam erat velit scelerisque. Enim diam vulputate 
            ut pharetra sit. Auctor urna nunc id cursus metus aliquam. Ut enim 
            ad minim veniam.
          </p>

          {/* Thumbnails */}
          <div className="flex flex-row gap-4 md:gap-6 mb-12">
             <div className="w-28 h-16 rounded-[50px] overflow-hidden cursor-pointer hover:scale-105 transition-transform shadow-md">
                <img src={THUMB_SPA} alt="Spa" className="w-full h-full object-cover" />
             </div>
             <div className="w-28 h-16 rounded-[2rem] overflow-hidden flex items-center justify-center cursor-pointer hover:scale-105 transition-transform shadow-md bg-beige">
                 <img src={THUMB_PRODUCT} alt="Products" className="w-12 h-12 object-contain mix-blend-multiply opacity-80" />
             </div>
             <div className="w-28 h-16 rounded-[50px] overflow-hidden cursor-pointer hover:scale-105 transition-transform shadow-md">
                <img src={THUMB_CREAM} alt="Cream" className="w-full h-full object-cover" />
             </div>
          </div>

          {/* Button */}
          <button className="text-white bg-[#4A423E] text-xs font-bold uppercase tracking-[0.2em] px-10 py-4 shadow-xl hover:opacity-90 transition-all duration-300">
            Appointment
          </button>
          
        </motion.div>

      </div>
    </section>
  );
};

// Helper Component for the rotating badge
const CircularBadge = ({ text }) => {
  return (
    <div className="relative w-36 h-36 flex items-center justify-center bg-white rounded-full shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)]">
       <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-xl opacity-80 rotate-45 text-brown">✦</span>
       </div>
       <motion.div 
         animate={{ rotate: 360 }}
         transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
         className="w-full h-full absolute inset-0 p-2"
       >
         <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
            <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
            <text fontSize="11" fontWeight="500" fill="#3A3430" letterSpacing="4px">
              <textPath href="#circlePath" startOffset="0%">
                {text}
              </textPath>
            </text>
         </svg>
       </motion.div>
    </div>
  );
};

export default Hero;