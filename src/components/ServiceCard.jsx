import React from "react";
import { FaClock, FaCalendarCheck, FaCoins } from "react-icons/fa";

const ServiceCard = ({ title, price, duration, image, onBook }) => {
  // Logic: Earn 10% of price as coins
  const earnedCoins = Math.floor(parseInt(price) * 0.10);

  return (
    <div className="group relative w-full cursor-pointer select-none">
      
      {/* === IMAGE CONTAINER === */}
      {/* Removed overflow-hidden from the parent relative div so the border can sit on the edge perfectly */}
      <div className="relative h-[350px] w-full bg-gray-100">
        
        {/* Inner Container for Image Zoom (Keeps overflow hidden for the image only) */}
        <div className="w-full h-full overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
          />
        </div>

        {/* === COIN BADGE === */}
        <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm border border-[#EADCC4]">
            <FaCoins className="text-[#ff8901] text-xs" />
            <span className="text-[10px] font-bold text-[#3A3430] uppercase tracking-wide">
                +{earnedCoins} Coins
            </span>
        </div>

        {/* === FRAME ANIMATION (AROUND THE CORNERS) === */}
        {/* Changes:
            1. Positions are now top-0/left-0 and bottom-0/right-0 (The exact edge).
            2. Border color is now #3A3430 (Theme Brown) instead of white.
            3. Width/Height calculates to 100% to trace the full frame.
            4. Added z-30 to ensure it sits on top of everything.
        */}
        
        {/* Top-Left Line (Draws Right & Down) */}
        <div className="absolute top-0 left-0 w-0 h-0 border-t-[1px] border-l-[1px] border-[#3A3430] opacity-0 transition-all duration-500 ease-out group-hover:w-full group-hover:h-full group-hover:opacity-100 z-30 pointer-events-none" />
        
        {/* Bottom-Right Line (Draws Left & Up) */}
        <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[1px] border-r-[1px] border-[#3A3430] opacity-0 transition-all duration-500 ease-out group-hover:w-full group-hover:h-full group-hover:opacity-100 z-30 pointer-events-none" />


        {/* === HOVER BUTTON === */}
        <div className="absolute inset-x-0 bottom-8 flex justify-center opacity-0 translate-y-4 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0 z-20">
          <button 
            onClick={onBook}
            className="flex items-center gap-2 bg-[#3A3430] text-white hover:bg-[#ff8901] px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg transition-colors duration-300"
          >
            <FaCalendarCheck className="text-sm" /> Book Now
          </button>
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-20 transition-opacity duration-300 pointer-events-none" />
      </div>

      {/* === CONTENT === */}
      <div className="text-center mt-5 space-y-1">
        <h3 className="font-serif text-2xl text-[#3A3430] italic group-hover:text-[#ff8901] transition-colors duration-300">
          {title}
        </h3>
        
        {/* Meta Info */}
        <div className="flex items-center justify-center gap-4 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em] mt-2">
            <div className="flex items-center gap-1">
                <FaClock /> {duration}
            </div>
            <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
            <div>
                Starts ₹{price}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;