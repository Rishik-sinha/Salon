import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <div className="bg-[#F9F7F2] min-h-screen pt-20">
      
      {/* 1. Hero Banner */}
      <div className="relative h-[60vh] w-full overflow-hidden">
         <img 
           src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?q=80&w=2000&auto=format&fit=crop" 
           alt="About Hero" 
           className="w-full h-full object-cover"
         />
         <div className="absolute inset-0 bg-[#3A3430]/40 flex items-center justify-center">
            <motion.h1 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="text-6xl md:text-8xl font-serif text-white italic"
            >
              Our Story
            </motion.h1>
         </div>
      </div>

      <div className="max-w-[1200px] mx-auto px-6 py-24">
         
         {/* 2. Mission Statement */}
         <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-32 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
               <h2 className="text-4xl font-serif text-[#3A3430] mb-6 leading-tight">
                 Redefining the <br/>
                 <span className="italic text-[#ff8901]">Art of Grooming</span>
               </h2>
               <div className="w-16 h-[2px] bg-[#3A3430] mb-6"></div>
               <p className="text-gray-500 font-sans leading-loose text-lg">
                 Founded in 2025, Saloon was born from a simple belief: luxury shouldn't be fragmented. 
                 We noticed that finding a premium haircut was one journey, and finding organic products was another. 
                 We built this ecosystem to bridge that gap—connecting you to the best local artisans and global brands 
                 in one seamless experience.
               </p>
            </motion.div>
            
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.8 }}
               viewport={{ once: true }}
               className="relative"
            >
               <div className="absolute inset-0 border-2 border-[#EADCC4] translate-x-4 translate-y-4 -z-0"></div>
               <img 
                 src="https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1000&auto=format&fit=crop" 
                 alt="Mission" 
                 className="relative z-10 w-full h-[400px] object-cover shadow-xl"
               />
            </motion.div>
         </div>

         {/* 3. Core Values Grid */}
         <div className="mb-24">
            <div className="text-center mb-16">
               <h3 className="text-4xl font-serif text-[#3A3430] italic">Our Core Values</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {[
                 { title: "Transparency", icon: "💎", desc: "No hidden costs, no fake products. We verify every vendor and item." },
                 { title: "Quality", icon: "✨", desc: "We only partner with salons rated 4.5+ stars to ensure your experience is premium." },
                 { title: "Community", icon: "🤝", desc: "Every booking supports a local business owner in your neighborhood." }
               ].map((val, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.2, duration: 0.6 }}
                   className="bg-white p-10 text-center shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-2 transition-transform duration-300"
                 >
                    <div className="text-4xl mb-4">{val.icon}</div>
                    <h4 className="text-xl font-serif text-[#3A3430] mb-3">{val.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
                 </motion.div>
               ))}
            </div>
         </div>

      </div>
    </div>
  );
};

export default About;