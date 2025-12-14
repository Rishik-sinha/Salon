import React, { useRef, useState, useEffect } from "react";
import { motion, useAnimation, useMotionValue } from "framer-motion";
import ProductCard from "./ProductCard";

// --- REAL AMAZON DATA ---
const productsData = [
  {
    id: 1,
    title: "Neutrogena Hydro Boost",
    category: "Moisturizer",
    coins: 85,
    // Real Amazon Image
    image: "https://imgs.search.brave.com/GOGBhLmXYZeqQV90741lnP5Utyfxw-OgJkFqx4PjHUY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9hdG9t/aWNwaGFybWFjeS5p/bi9jZG4vc2hvcC9m/aWxlcy9uZXV0cm9n/ZW5hLWh5ZHJvLWJv/b3N0LXdhdGVyLWdl/bC02OTU0MTIuanBn/P3Y9MTc1MDkyODE1/MiZ3aWR0aD0yMDQ4",
    link: "https://www.amazon.in/Neutrogena-Hydro-Boost-Water-50g/dp/B01N2U8Y5M",
    isSale: true
  },
  {
    id: 2,
    title: "Minimalist 10% Vitamin C",
    category: "Face Serum",
    coins: 70,
    image: "https://imgs.search.brave.com/-wC2YOJ4raKDrPN98sTuAUbkR_rtnTct1KY3okI8fXs/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YTYucHBsLW1lZGlh/LmNvbS8vdHI6aC03/NTAsdy03NTAsYy1h/dF9tYXgsZHByLTIs/cS00MC9zdGF0aWMv/aW1nL3Byb2R1Y3Qv/MzczMDY5L21pbmlt/YWxpc3Qtdml0YW1p/bi1jLTEwLXBlcmNl/bnRhZ2UtZmFjZS1z/ZXJ1bS1mb3ItZm9y/LWJyaWdodGVyLWds/b3dpbmctYW5kLWhl/YWx0aHktbG9va2lu/Zy1za2luLXdoaWNo/LWFsc28tcmVkdWNl/LXN1bi1kYW1hZ2Ut/MTAtbWxfMV9kaXNw/bGF5XzE3MDU1Nzk0/ODZfMzdlMzkwZWMu/anBn",
    link: "https://www.amazon.in/Minimalist-Vitamin-Face-Serum-Glowing/dp/B09CNN73SQ",
    isSale: false
  },
  {
    id: 3,
    title: "Cetaphil Gentle Cleanser",
    category: "Face Wash",
    coins: 45,
    image: "https://imgs.search.brave.com/gLSDNsukTokIuM_faVVV_8vH3fpa-OWM9A7uOVhwJtE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/Y2V0YXBoaWwuY28u/aWQvZHcvaW1hZ2Uv/djIvQkdHTl9QUkQv/b24vZGVtYW5kd2Fy/ZS5zdGF0aWMvLS9T/aXRlcy1nYWxkZXJt/YS1pZC1tLWNhdGFs/b2cvZGVmYXVsdC9k/d2Q4ZmY0MDQ0L0dl/bnRsZV9Ta2luX0Ns/ZWFuc2VyL0NldGFw/aGlsX0dTQ18xTCUy/MERlc2t0b3AlMjAo/MSkucG5nP3N3PTkw/MCZzaD05MDAmc209/Zml0JnE9ODU",
    link: "https://www.amazon.in/Cetaphil-Gentle-Skin-Cleanser-125ml/dp/B01CCGW4OE",
    isSale: false
  },
  {
    id: 4,
    title: "Philips Series 3000",
    category: "Trimmer",
    coins: 150,
    image: "https://imgs.search.brave.com/wjfeYf1iDNidJesxrGO341FR_U_a6P80d0blIBpepQ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly81Lmlt/aW1nLmNvbS9kYXRh/NS9CSS9TQS9NVC9T/RUxMRVItODQ4NTMw/MjUvcGhpbGlwcy10/cmltbWVyLTMyMDUt/MTAwMHgxMDAwLmpw/Zw",
    link: "https://www.amazon.in/Philips-Cordless-Rechargeable-Trimmer-QT4011/dp/B00JB2C4K6",
    isSale: true
  },
  {
    id: 5,
    title: "Beardo Godfather Oil",
    category: "Beard Care",
    coins: 35,
    image: "https://imgs.search.brave.com/BNXJa2QZqnjyDhErTwkhPehcIH96vfnS7Yqp6_qojbA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4u/dGlyYWJlYXV0eS5j/b20vdjIvYmlsbG93/aW5nLXNub3dmbGFr/ZS00MzQyMzQvdGly/YS1wL3dya3IvcHJv/ZHVjdHMvcGljdHVy/ZXMvaXRlbS9mcmVl/L3Jlc2l6ZS13OjU0/MC85MzQwMzIvTERk/ZDlpTERWRi05MzQw/MzItMS5qcGc",
    link: "https://www.amazon.in/Beardo-Godfather-Lite-Beard-Mustache/dp/B01N7G37G5",
    isSale: true
  },
  {
    id: 6,
    title: "L'Oreal Men Expert",
    category: "Exfoliator",
    coins: 55,
    image: "https://imgs.search.brave.com/ESOjxv9AOBBZNzjj_-rHZq1cXdFIoyKQt7B6HwdpFR8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/dHAyLm1venUuY29t/LzI4OTQ1LW0xL2Nt/cy9maWxlcy9MMTcw/OTIxNi9sYXJnZS9M/MTcwOTIxNi5KUEc",
    link: "https://www.amazon.in/Loreal-Paris-Expert-Volcano-Face/dp/B01M3QG10E",
    isSale: false
  }
];

const Products = () => {
  const carouselRef = useRef();
  const [width, setWidth] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const controls = useAnimation();
  const x = useMotionValue(0);

  // Calculate the total scrollable width correctly
  useEffect(() => {
    const updateWidth = () => {
      if (carouselRef.current) {
        setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
      }
    };

    updateWidth();
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Handle Dot Click
  const handleDotClick = (index) => {
    setActiveIndex(index);
    const segments = 2; 
    const targetX = -(width / segments) * index;
    
    controls.start({
      x: targetX,
      transition: { type: "spring", stiffness: 300, damping: 30 }
    });
  };

  // Update Active Dot when Dragging Ends
  const handleDragEnd = () => {
    const currentX = x.get();
    const segmentWidth = width / 2;
    const positiveX = Math.abs(currentX);
    
    if (positiveX < segmentWidth / 2) {
        setActiveIndex(0);
    } else if (positiveX < segmentWidth * 1.5) {
        setActiveIndex(1);
    } else {
        setActiveIndex(2);
    }
  };

  return (
    <section className="py-24 bg-cream overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* === HEADER SECTION === */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-[#3A3430] mb-3">
            Beauty & Grooming
          </h2>
          <p className="text-[11px] font-bold tracking-[0.3em] text-gray-400 uppercase font-sans">
            Amazon Bestsellers
          </p>
        </div>

        {/* === DRAGGABLE CAROUSEL === */}
        <motion.div 
          ref={carouselRef} 
          className="cursor-grab active:cursor-grabbing overflow-hidden"
          whileTap={{ cursor: "grabbing" }}
        >
          <motion.div 
            drag="x" 
            dragConstraints={{ right: 0, left: -width }} 
            animate={controls}
            style={{ x }}
            onDragEnd={handleDragEnd}
            className="flex gap-8"
          >
            {productsData.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </motion.div>
        </motion.div>

        {/* === NAVIGATION DOTS === */}
        <div className="flex justify-center gap-3 mt-12">
            {[0, 1, 2].map((dotIndex) => (
                <button 
                    key={dotIndex} 
                    onClick={() => handleDotClick(dotIndex)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                        activeIndex === dotIndex ? "w-8 bg-[#3A3430]" : "w-2 bg-gray-300 hover:bg-gray-400"
                    }`}
                    aria-label={`Scroll to page ${dotIndex + 1}`}
                />
            ))}
        </div>

      </div>
    </section>
  );
};

export default Products;