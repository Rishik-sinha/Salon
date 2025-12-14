import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaSearch, FaGift } from "react-icons/fa";
import ProductCard from "../components/ProductCard";
import ClaimModal from "../components/ClaimModal";

// --- Mock Data ---
const productsData = [
  { id: 1, title: "Philips Series 3000", category: "Gadgets", price: "1499", coins: 50, image: "https://imgs.search.brave.com/wjfeYf1iDNidJesxrGO341FR_U_a6P80d0blIBpepQ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly81Lmlt/aW1nLmNvbS9kYXRh/NS9CSS9TQS9NVC9T/RUxMRVItODQ4NTMw/MjUvcGhpbGlwcy10/cmltbWVyLTMyMDUt/MTAwMHgxMDAwLmpw/Zw", isSale: true },
  { id: 2, title: "Beardo Godfather Oil", category: "Beard", price: "350", coins: 20, image: "https://imgs.search.brave.com/UYXIRSfESMjlHXxjfjDK7aApZFNQ83OJQ7Se-1iB774/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFJeVZ0aThhVUwu/anBn", isSale: false },
  { id: 3, title: "L'Oreal Men Expert", category: "Skin", price: "499", coins: 30, image: "https://imgs.search.brave.com/ESOjxv9AOBBZNzjj_-rHZq1cXdFIoyKQt7B6HwdpFR8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/dHAyLm1venUuY29t/LzI4OTQ1LW0xL2Nt/cy9maWxlcy9MMTcw/OTIxNi9sYXJnZS9M/MTcwOTIxNi5KUEc", isSale: true },
  { id: 4, title: "Ustraa Hair Wax", category: "Hair", price: "299", coins: 15, image: "https://imgs.search.brave.com/lUFiFVbQIRSYvwjVwyVoHYZZnHCCAWkf32NKfs6AfWg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/YXRvemluZGlhbnBy/b2R1Y3RzLmNvbS9j/ZG4vc2hvcC9wcm9k/dWN0cy91cy0xOS5q/cGc_dj0xNzU1NTg2/MjY5JndpZHRoPTE5/NDY", link: "https://amazon.in", isSale: false },
  { id: 5, title: "Park Avenue Kit", category: "Kits", price: "850", coins: 40, image: "https://imgs.search.brave.com/b-xWknRmBrdP4B6glZclOoJZGBqBZdu-2SbRKgSqN1s/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9ydWtt/aW5pbTEuZmxpeGNh/cnQuY29tL2ltYWdl/LzQxNi80MTYvY29t/Ym8ta2l0L2ovaC9m/L3BrLTEtcGFyay1h/dmVudWUtbWVuLXMt/ZXNzZW50aWFsLWtp/dC1vcmlnaW5hbC1p/bWFlY2I5Mmp3OHpm/cnlnLmpwZWc_cT03/MA", link: "https://amazon.in", isSale: true },
  { id: 6, title: "Charcoal Soap", category: "Skin", price: "199", coins: 10, image: "https://imgs.search.brave.com/4iXdU8RR_fZkDS2ZbvmMMIhdK35LfiZvvnJrtGi1TnE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NzFLdEM1TnEteUwu/anBn", link: "https://amazon.in", isSale: false },
  { id: 7, title: "Forest Essentials", category: "Luxury", price: "2500", coins: 100, image: "https://imgs.search.brave.com/gqyLhKsqzUh1TbAKFgdeeIR7RABwjktHoBXkYkmfZ04/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDFVTDdmeTMzZUwu/anBn", link: "https://amazon.in", isSale: true },
  { id: 8, title: "Kama Ayurveda", category: "Luxury", price: "3000", coins: 120, image: "https://imgs.search.brave.com/6C-ylezZDZ-PUssOaI_cSK5klQQhAqH_puSft2_faRU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tLm1l/ZGlhLWFtYXpvbi5j/b20vaW1hZ2VzL0kv/NDEzdjh2RWUxOUwu/anBn", link: "https://amazon.in", isSale: false },
];

const ShopPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  
  const filteredProducts = productsData.filter(product => 
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="pt-32 min-h-screen bg-[#F9F7F2] pb-20 px-6">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <h1 className="text-5xl md:text-6xl font-serif text-[#3A3430] mb-2 italic">The Store</h1>
            <p className="text-gray-400 font-sans tracking-[0.2em] text-xs font-bold uppercase">Curated Essentials</p>
          </motion.div>

          {/* Action Area */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }} 
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col md:flex-row gap-4 w-full md:w-auto"
          >
             <div className="relative">
                <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                    type="text" 
                    placeholder="Search products..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full md:w-64 bg-white border border-[#EADCC4] rounded-full py-3 pl-12 pr-6 text-[#3A3430] focus:outline-none focus:border-[#3A3430]"
                />
             </div>
             
             <button 
                onClick={() => setIsModalOpen(true)}
                className="flex items-center justify-center gap-2 bg-[#3A3430] text-white px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#ff8901] transition-colors shadow-lg"
             >
                <FaGift /> Claim Coins
             </button>
          </motion.div>
        </div>

        {/* Product Grid */}
        <motion.div 
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.1 } }
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
        >
          {filteredProducts.map((product) => (
            <motion.div key={product.id} variants={{ hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } }}>
               <ProductCard {...product} />
            </motion.div>
          ))}
        </motion.div>

      </div>
      <ClaimModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default ShopPage;