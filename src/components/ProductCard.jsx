import React from "react";
import { FaAmazon, FaCoins } from "react-icons/fa";

const ProductCard = ({ title, category, image, coins, link, isSale }) => {
  return (
    <div className="group relative w-full md:w-[320px] shrink-0 cursor-pointer select-none">
      
      {/* === IMAGE CONTAINER === */}
      {/* Removed overflow-hidden from parent so border sits on the outer edge */}
      <div className="relative h-[400px] w-full bg-white">
        
        {/* Inner Container for Zoom Effect (Keeps image contained) */}
        <div className="w-full h-full overflow-hidden">
           <img
             src={image}
             alt={title}
             className="h-full w-full object-contain p-4 transition-transform duration-700 ease-in-out group-hover:scale-110"
           />
        </div>

        {/* 'SALE' Badge */}
        {isSale && (
          <div className="absolute left-4 top-4 z-20 bg-[#3A3430] px-3 py-1 text-[10px] font-bold text-white uppercase tracking-[0.2em]">
            Sale
          </div>
        )}

        {/* === FRAME ANIMATION (AROUND THE EDGES) === */}
        {/* Top-Left Line (Draws Right & Down) */}
        <div className="absolute top-0 left-0 w-0 h-0 border-t-[1px] border-l-[1px] border-[#3A3430] opacity-0 transition-all duration-500 ease-out group-hover:w-full group-hover:h-full group-hover:opacity-100 z-30 pointer-events-none" />
        
        {/* Bottom-Right Line (Draws Left & Up) */}
        <div className="absolute bottom-0 right-0 w-0 h-0 border-b-[1px] border-r-[1px] border-[#3A3430] opacity-0 transition-all duration-500 ease-out group-hover:w-full group-hover:h-full group-hover:opacity-100 z-30 pointer-events-none" />

        {/* === HOVER OVERLAY BUTTON === */}
        <div className="absolute inset-x-0 bottom-8 flex justify-center opacity-0 translate-y-4 transition-all duration-500 ease-out group-hover:opacity-100 group-hover:translate-y-0 z-40">
          <a 
            href={link} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-[#3A3430] hover:bg-[#ff8901] text-white px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg transition-colors duration-300"
          >
            <FaAmazon className="text-sm" /> Buy on Amazon
          </a>
        </div>

        {/* Soft Overlay */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none z-10" />
      </div>

      {/* === PRODUCT INFO === */}
      <div className="text-center mt-5 space-y-1">
        <h3 className="font-serif text-2xl text-[#3A3430] leading-tight group-hover:text-[#ff8901] transition-colors duration-300">
          {title}
        </h3>
        
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
          {category || "Grooming"}
        </p>

        {/* Coin Reward Section */}
        <div className="flex items-center justify-center gap-3 text-sm font-medium pt-2">
           <span className="text-gray-300 line-through text-xs">
             ₹{(parseInt(coins) * 20).toLocaleString()}
           </span>
           <div className="flex items-center gap-1.5 text-[#3A3430] bg-[#fdf6e9] px-3 py-1 rounded-full border border-[#faebd7]">
             <FaCoins className="text-[#ff8901] text-xs" />
             <span className="font-bold tracking-wider text-xs">Earn {coins}</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;