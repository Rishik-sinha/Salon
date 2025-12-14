import React from "react";
import { motion } from "framer-motion";

// --- Mock Data ---
const categories = [
  { id: 1, title: "Cleansers", count: "1 ITEMS", image: "https://imgs.search.brave.com/bcbU1XAbUybw7gxrMjfJ8pR4OhGR1zzKU6TxnwjYtd4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pNS53/YWxtYXJ0aW1hZ2Vz/LmNvbS9zZW8vQ2Vy/YVZlLUh5ZHJhdGlu/Zy1GYWNpYWwtQ2xl/YW5zZXItRGFpbHkt/RmFjZS1XYXNoLWZv/ci1Ob3JtYWwtdG8t/RHJ5LVNraW4tMTIt/Zmwtb3pfODE2ZDdk/MDAtZDVjZC00ZjEz/LTllYzItYWFhZTRl/MGM3MjYwLmNiOTY3/YmI4YjgzM2I5YWZm/MWE2ZmQ3OTc5Y2Y1/Njg3LmpwZWc_b2Ru/SGVpZ2h0PTU4MCZv/ZG5XaWR0aD01ODAm/b2RuQmc9RkZGRkZG", delay: 0.1 },
  { id: 2, title: "Creams", count: "11 ITEMS", image: "https://st5.depositphotos.com/20017878/79270/i/380/depositphotos_792705986-stock-photo-collection-gentle-child-cosmetic-products.jpg", delay: 0.2 },
  { id: 3, title: "Revitalizers", count: "1 ITEMS", image: "https://imgs.search.brave.com/7iGRqYcz3Q5Qus2fxqgKYU9qMcxq8JpLkQFXmVCjv2s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9sZXZh/dGV5b3UuY29tL2Nk/bi9zaG9wL2ZpbGVz/L3Jldml0YWxpemVy/LW1hbmdvLWNhcm91/c2VsLTFfbGFyZ2Uu/anBnP3Y9MTc1Mzg4/Njg4Ng", delay: 0.3 },
  { id: 4, title: "Moisturizers", count: "4 ITEMS", image: "https://imgs.search.brave.com/su775cybOBFQjjeKV553VhGzpIvH1i3R3LTVnYlNuTc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/dGhld2lyZWN1dHRl/ci5jb20vd3AtY29u/dGVudC9tZWRpYS8y/MDI1LzAzL0JFU1Qt/RkFDSUFMLU1PSVNU/VVJJWkVSUy1TVUIt/MjA0OHB4LTE4MzAu/anBnP2F1dG89d2Vi/cCZxdWFsaXR5PTc1/JndpZHRoPTEwMjQ", delay: 0.4 },
  { id: 5, title: "Skin Care", count: "1 ITEMS", image: "https://imgs.search.brave.com/LhHIOkE1nbWE_I2aizujH-GcYWpIRKKjRGXQTxmu32s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMjE5/NzYxOTAxNy9waG90/by92YXJpZXR5LW9m/LXNraW5jYXJlLWFu/ZC1iZWF1dHktcHJv/ZHVjdHMuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWw0a2k4/QS1VeDhSX2xicGNQ/QjRJSmJTYlRDTmtU/X1FPVWZTdUFuY2lz/Y3c9", delay: 0.5 },
];

const Categories = () => {
  return (
    <section className="relative py-24 bg-white overflow-hidden">
      
      {/* ================= FLORAL DECORATIONS ================= */}
      
      {/* 1. Left Twig (Tall, curving up) */}
      <motion.img 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 0.8, x: 0 }}
        transition={{ duration: 1.5 }}
        src="https://png.pngtree.com/png-vector/20220610/ourmid/pngtree-aesthetic-flower-line-art-png-image_4963503.png"
        alt="Floral Left" 
        className="absolute bottom-[-50px] left-[-20px] w-48 md:w-72 opacity-80 pointer-events-none z-0 rotate-[15deg] grayscale contrast-150"
      />

      {/* 2. Right Bush (Small, bottom right) */}
      <motion.img 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 0.8, y: 0 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        src="https://png.pngtree.com/png-vector/20221227/ourmid/pngtree-flower-line-art-minimalist-aesthetic-png-image_6539223.png"
        alt="Floral Right" 
        className="absolute bottom-[-30px] right-[-30px] w-40 md:w-64 opacity-80 pointer-events-none z-0 -rotate-[15deg] grayscale contrast-150"
      />

      {/* ================= MAIN CONTENT ================= */}
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-serif text-[#3A3430] mb-4 italic">
            Shop Category
          </h2>
          <div className="flex items-center justify-center gap-3">
             <span className="h-[1px] w-8 bg-gray-300"></span>
             <p className="text-[11px] font-bold tracking-[0.3em] text-gray-400 uppercase font-sans">
               POPULAR CATEGORIES
             </p>
             <span className="h-[1px] w-8 bg-gray-300"></span>
          </div>
        </div>

        {/* Categories Grid (Top 3, Bottom 2) */}
        <div className="flex flex-wrap justify-center gap-x-12 gap-y-16">
          {categories.map((cat) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: cat.delay }}
              className="group flex flex-col items-center cursor-pointer w-[200px]"
            >
              {/* Image Circle */}
              <div className="relative w-48 h-48 rounded-full mb-6">
                {/* Border effect that rotates on hover */}
                <div className="absolute inset-0 rounded-full border border-gray-200 group-hover:border-[#3A3430] group-hover:scale-105 transition-all duration-700"></div>
                
                {/* Image */}
                <div className="absolute inset-2 rounded-full overflow-hidden">
                   <img 
                     src={cat.image} 
                     alt={cat.title} 
                     className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 grayscale-[20%] group-hover:grayscale-0" 
                   />
                </div>
              </div>

              {/* Title & Count */}
              <h3 className="text-3xl font-serif text-[#3A3430] italic mb-2 group-hover:text-[#ff8901] transition-colors">
                {cat.title}
              </h3>
              <span className="text-[10px] font-bold tracking-[0.2em] text-gray-400 uppercase font-sans">
                ({cat.count})
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Categories;