import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaStar, FaQuoteRight } from "react-icons/fa";

// --- Mock Data ---
const testimonials = [
  {
    id: 1,
    name: "Jessica Thomas",
    role: "MANAGER",
    text: "Vestibulum feugiat finibus accumsan. Nunc facilisis ullamcorper turpis a malesuada. Suspendisse odio orci, aliquet et feugiat et, pretium nec enim. Praesent elit odio, tempor eu orci nec, faucibus posuere massa. Quisque purus nulla, porttitor eu nisi sed, molestie ullamcorper turpis.",
    image: "https://imgs.search.brave.com/ied9LokLGLqab_1S-gRbGN7JkD2mDO7vV4RavV2kcEY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAyLzIyLzEwLzYy/LzM2MF9GXzIyMjEw/NjIyOF9OUDVmMGdY/aTNKT0NnbWFUc0V5/ZzdSdXlLZ3dETEd1/WS5qcGc"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "MODEL",
    text: "Absolutely in love with the organic skincare range! My skin has never felt this hydrated and glowing. The service at their partner salons is top-notch, truly a luxury experience without the hassle.",
    image: "https://imgs.search.brave.com/xf1EacXaHwBvXob298nJbRltdeDdqc2-CucFZPvpFLo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/ZnJlZS1wc2QvZXhw/cmVzc2l2ZS13b21h/bi1nZXN0dXJpbmdf/MjMtMjE1MDE5ODY3/Ni5qcGc_c2VtdD1h/aXNfaHlicmlkJnc9/NzQwJnE9ODA"
  },
  {
    id: 3,
    name: "Emily Clark",
    role: "STYLIST",
    text: "The best investment for my hair. The natural oils are a game changer. I recommend Saloon to all my clients because of the transparency and quality they maintain.",
    image: "https://imgs.search.brave.com/eI-Zt2HUDMK8qZA3eltvV7X3aexREAo9qzQCEcUcwM8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9mYXNoaW9uLXBv/cnRyYWl0LWhhcHB5/LXdvbWFuLXdpdGgt/YXJtcy1jcm9zc2Vk/LXN0dWRpby1pc29s/YXRlZC13aGl0ZS1i/YWNrZ3JvdW5kLWZh/Y2Utc3R1ZGVudC1j/b25maWRlbmNlLXBl/cnNvbi1jYXN1YWwt/Y2xvdGhlcy10cmVu/ZHktc3R5bGlzaC1t/b2RlbC1zd2VkZW4t/YmFja2Ryb3BfNTkw/NDY0LTMwNDMyMi5q/cGc_c2VtdD1haXNf/aHlicmlkJnc9NzQw/JnE9ODA"
  }
];

const Testimonials = () => {
  const [activeindex, setActiveIndex] = useState(0);

  return (
    <section className="relative w-full bg-[#F5F5F5] overflow-hidden">
      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
        
        {/* ================= LEFT: IMAGE SECTION ================= */}
        <div className="relative h-[500px] lg:h-auto overflow-hidden">
           <AnimatePresence mode="wait">
             <motion.img 
               key={activeindex}
               initial={{ opacity: 0, scale: 1.1 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.8 }}
               src={testimonials[activeindex].image} 
               alt="Testimonial" 
               className="absolute inset-0 w-full h-full object-cover object-top"
             />
           </AnimatePresence>
           
           {/* Gradient Overlay for mobile readability */}
           <div className="absolute inset-0 bg-gradient-to-t from-[#F5F5F5] to-transparent lg:hidden"></div>
        </div>


        {/* ================= RIGHT: CONTENT SECTION ================= */}
        <div className="relative flex flex-col justify-center px-8 md:px-16 py-16 lg:py-0">
           
           {/* Quote Icon (Background Decor) */}
           <div className="absolute top-10 right-10 text-[#E0E0E0] text-9xl font-serif leading-none select-none pointer-events-none">
              <FaQuoteRight />
           </div>

           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             transition={{ duration: 0.8 }}
             viewport={{ once: true }}
             className="relative z-10 max-w-xl"
           >
              {/* Header */}
              <h2 className="text-5xl md:text-6xl font-serif italic text-[#3A3430] mb-8">
                Testimonials
              </h2>

              {/* Dynamic Text Content */}
              <div className="h-[280px] md:h-[220px]"> {/* Fixed height to prevent jumping */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeindex}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                  >
                    <p className="text-gray-500 font-sans text-sm md:text-base leading-loose mb-8">
                      {testimonials[activeindex].text}
                    </p>

                    {/* Star Rating */}
                    <div className="flex gap-1 text-[#3A3430] text-xs mb-4">
                        {[...Array(5)].map((_, i) => (
                            <FaStar key={i} />
                        ))}
                        <span className="text-gray-300">☆</span> {/* Empty star for style matching */}
                    </div>

                    {/* Name & Role */}
                    <div>
                        <span className="font-serif text-xl italic text-[#3A3430] font-bold">
                            {testimonials[activeindex].name}
                        </span>
                        <span className="mx-2 text-gray-400">–</span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400">
                            {testimonials[activeindex].role}
                        </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Dots */}
              <div className="flex gap-3 mt-10">
                 {testimonials.map((_, index) => (
                    <button 
                      key={index}
                      onClick={() => setActiveIndex(index)}
                      className={`w-3 h-3 rounded-full border transition-all duration-300 ${
                          activeindex === index 
                          ? "bg-[#3A3430] border-[#3A3430] scale-110" 
                          : "bg-transparent border-gray-400 hover:border-[#3A3430]"
                      }`}
                    />
                 ))}
              </div>

           </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Testimonials;