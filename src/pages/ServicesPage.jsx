import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import ServiceCard from "../components/ServiceCard";
import BookingModal from "../components/BookingModal";

// --- Mock Data ---
const allServices = [
  { id: 1, title: "Classic Haircut", category: "Hair", price: "200", duration: "30 min",  image: "https://imgs.search.brave.com/ZhD0zhk6Lw7SKgtNHv4HbcBTDZvq5DmUiwZ_YaKMBv8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wYXJs/b3JvbnRyZW1vbnQu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDIzLzA4L2NsYXNz/aWMtZmF1eC1oYXdr/LWhhaXJjdXQuanBn",
  },
  { id: 2, title: "Beard Grooming", category: "Beard", price: "150", duration: "20 min", image: "https://imgs.search.brave.com/li3t-6vN8z383cCWhXMHLAS8lsszNHHgVk6IIy9mREc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTYv/NjQ0LzE1MC9zbWFs/bC9hLW1hbi13aXRo/LWEtZnVsbC1iZWFy/ZC1pcy1seWluZy1i/YWNrLWNvbWZvcnRh/Ymx5LWluLWEtYmFy/YmVyc2hvcC1jaGFp/ci1hcy1hLWJhcmJl/ci1leHBlcnRseS10/cmltcy1oaXMtYmVh/cmQtd2FybS1saWdo/dGluZy1jcmVhdGVz/LWEtcmVsYXhlZC1h/dG1vc3BoZXJlLXBo/b3RvLmpwZw",
   },
  { id: 3, title: "Facial Treatment", category: "Skin", price: "800", duration: "45 min", image: "https://imgs.search.brave.com/lqjniQU52UWIPHLUlpHTmwp5XxFMYwEwI7kjZyaGAkI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9zZXJ1/bS1mYWNpYWwtdHJl/YXRtZW50LXlvdW5n/LXdvbWFuLXNwYS1z/YWxvbi1wYXJsb3Vy/LTQ5NDA1ODYxLmpw/Zw",
   },
  { id: 4, title: "Hair Coloring", category: "Hair", price: "1200", duration: "60 min", image: "https://imgs.search.brave.com/KrtvJZJ9H1H2tP95COcTlj3-TEhHj9g_NDb2nlLcWQY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNDYw/Mzg5ODcxL3Bob3Rv/L2hhaXItc2Fsb24t/Y29sb3JpbmcuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPVVx/RmZEMC1aNUpCd251/YU56cjJXTHU5dFFC/YTVLTVZWajZ3ejlj/TjhlZDQ9",
  },
  { id: 5, title: "Head Massage", category: "Massage", price: "300", duration: "20 min", image: "https://imgs.search.brave.com/zSjSnc_kHNzldF9v1ovKokz2Khp5RbzGE6kJwpqoK6M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9yZWxheGluZy1o/ZWFkLW1hc3NhZ2Vf/Mjc0Njg5LTQzOTEu/anBnP3NlbXQ9YWlz/X2h5YnJpZCZ3PTc0/MCZxPTgw",
  },
  { id: 6, title: "Full Body Spa", category: "Massage", price: "2500", duration: "90 min", image: "https://imgs.search.brave.com/vgczSyN0kr9AIuluR9BEDg0am7_C5GmT0mX-kwff3S0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zcGEt/Y2VudGVyLmluL2lt/YWdlcy9zZXJ2aWNl/cy8yLmpwZw",
  },
  { id: 7, title: "Manicure", category: "Nails", price: "1000", duration: "50 min", image: "https://imgs.search.brave.com/7xEn8cNurxZNiIAuaKsZpaknVCWncqeT46ajX2N_DLc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTYv/MjAwLzI5NC9zbWFs/bC9wZWRpY3VyZS1t/YXN0ZXItd29yay1j/bG9zZXVwLW9mLWZl/bWFsZS1mZWV0LWFu/ZC1oYW5kcy1pbi1n/bG92ZXMtd2l0aC1h/LW5haWwtZmlsZS1w/aG90by5qcGc",
  },
  { id: 8, title: "Bridal Makeup", category: "Makeup", price: "5000", duration: "120 min", image: "https://imgs.search.brave.com/guPN6IfUQPjWlugiadXOY-i1gK9wyTpTCf0d2YOaqdo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3dhZ21lZS5jb20v/c3RhdGljL3ZlcnNp/b24xNzU4MTAyNTAw/L2Zyb250ZW5kL1N3/YWdtZWUvVGhlbWUv/ZW5fVVMvaW1hZ2Vz/L2JsZWFjaC5qcGc",
  },
];

const ServicesPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const categories = ["All", "Hair", "Beard", "Skin", "Massage", "Makeup"];

  // Filter Logic
  const filteredServices = allServices.filter((service) => {
    const matchesSearch = service.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || service.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  // Animation Variants
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVars = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="pt-32 min-h-screen bg-[#F9F7F2] pb-20 px-6">
      <div className="max-w-[1400px] mx-auto">
        
        {/* --- Header & Search --- */}
        <div className="flex flex-col items-center mb-16 space-y-10">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-serif text-[#3A3430] mb-2 italic">Service Menu</h1>
            <p className="text-gray-400 font-sans tracking-[0.2em] text-xs font-bold uppercase">Discover Luxury</p>
          </motion.div>
          
          <div className="w-full max-w-4xl flex flex-col gap-8 items-center">
            
            {/* ENLARGED SEARCH INPUT */}
            <motion.div 
              initial={{ width: "80%", opacity: 0 }}
              animate={{ width: "100%", opacity: 1 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative w-full md:w-3/4 group"
            >
              <FaSearch className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 text-xl group-focus-within:text-[#3A3430] transition-colors" />
              <input 
                type="text" 
                placeholder="Find a treatment..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-white border border-[#EADCC4] rounded-full py-5 pl-16 pr-8 text-lg text-[#3A3430] placeholder:text-gray-300 focus:outline-none focus:border-[#3A3430] focus:ring-1 focus:ring-[#3A3430] transition-all shadow-lg hover:shadow-xl"
              />
            </motion.div>

            {/* FILTER PILLS (SCROLLBAR HIDDEN) */}
            {/* The class [&::-webkit-scrollbar]:hidden hides the scrollbar but keeps scrolling enabled */}
            <div className="flex gap-3 overflow-x-auto w-full justify-start md:justify-center [&::-webkit-scrollbar]:hidden -mx-4 px-4 md:mx-0 py-2">
                {categories.map((cat, index) => (
                    <motion.button
                        key={cat}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all border shrink-0 hover:scale-105 active:scale-95 ${
                            activeCategory === cat 
                            ? "bg-[#3A3430] text-white border-[#3A3430] shadow-md" 
                            : "bg-transparent text-gray-400 border-[#EADCC4] hover:border-[#3A3430] hover:text-[#3A3430]"
                        }`}
                    >
                        {cat}
                    </motion.button>
                ))}
            </div>
          </div>
        </div>

        {/* --- Services Grid --- */}
        <motion.div 
          variants={containerVars}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12"
        >
          {filteredServices.length > 0 ? (
            filteredServices.map((service) => (
              <motion.div key={service.id} variants={itemVars}>
                <ServiceCard 
                  {...service} 
                  onBook={() => { setSelectedService(service); setIsBookingOpen(true); }} 
                />
              </motion.div>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-gray-400 font-serif text-xl italic">No services found matching your criteria.</p>
              <button 
                onClick={() => {setSearchTerm(""); setActiveCategory("All")}}
                className="mt-4 text-[#3A3430] border-b border-[#3A3430] text-sm uppercase tracking-widest hover:text-[#ff8901] hover:border-[#ff8901] transition-colors"
              >
                Clear Filters
              </button>
            </div>
          )}
        </motion.div>

      </div>

      <BookingModal 
        isOpen={isBookingOpen} 
        onClose={() => setIsBookingOpen(false)} 
        service={selectedService}
      />
    </div>
  );
};

export default ServicesPage;