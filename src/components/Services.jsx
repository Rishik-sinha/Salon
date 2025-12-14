import React from "react";
import ServiceCard from "./ServiceCard";

// Expanded Mock Data (8 Items)
const servicesData = [
  {
    id: 1,
    title: "Classic Haircut",
    price: "200",
    duration: "30 min",
    image: "https://imgs.search.brave.com/ZhD0zhk6Lw7SKgtNHv4HbcBTDZvq5DmUiwZ_YaKMBv8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wYXJs/b3JvbnRyZW1vbnQu/Y29tL3dwLWNvbnRl/bnQvdXBsb2Fkcy8y/MDIzLzA4L2NsYXNz/aWMtZmF1eC1oYXdr/LWhhaXJjdXQuanBn",
  },
  {
    id: 2,
    title: "Beard Grooming",
    price: "150",
    duration: "20 min",
    image: "https://imgs.search.brave.com/li3t-6vN8z383cCWhXMHLAS8lsszNHHgVk6IIy9mREc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wNTYv/NjQ0LzE1MC9zbWFs/bC9hLW1hbi13aXRo/LWEtZnVsbC1iZWFy/ZC1pcy1seWluZy1i/YWNrLWNvbWZvcnRh/Ymx5LWluLWEtYmFy/YmVyc2hvcC1jaGFp/ci1hcy1hLWJhcmJl/ci1leHBlcnRseS10/cmltcy1oaXMtYmVh/cmQtd2FybS1saWdo/dGluZy1jcmVhdGVz/LWEtcmVsYXhlZC1h/dG1vc3BoZXJlLXBo/b3RvLmpwZw",
  },
  {
    id: 3,
    title: "Facial Treatment",
    price: "800",
    duration: "45 min",
    image: "https://imgs.search.brave.com/lqjniQU52UWIPHLUlpHTmwp5XxFMYwEwI7kjZyaGAkI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90aHVt/YnMuZHJlYW1zdGlt/ZS5jb20vYi9zZXJ1/bS1mYWNpYWwtdHJl/YXRtZW50LXlvdW5n/LXdvbWFuLXNwYS1z/YWxvbi1wYXJsb3Vy/LTQ5NDA1ODYxLmpw/Zw",
  },
  {
    id: 4,
    title: "Hair Coloring",
    price: "1200",
    duration: "60 min",
    image: "https://imgs.search.brave.com/KrtvJZJ9H1H2tP95COcTlj3-TEhHj9g_NDb2nlLcWQY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNDYw/Mzg5ODcxL3Bob3Rv/L2hhaXItc2Fsb24t/Y29sb3JpbmcuanBn/P3M9NjEyeDYxMiZ3/PTAmaz0yMCZjPVVx/RmZEMC1aNUpCd251/YU56cjJXTHU5dFFC/YTVLTVZWajZ3ejlj/TjhlZDQ9",
  },
  {
    id: 5,
    title: "Head Massage",
    price: "300",
    duration: "20 min",
    image: "https://imgs.search.brave.com/zSjSnc_kHNzldF9v1ovKokz2Khp5RbzGE6kJwpqoK6M/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWcu/ZnJlZXBpay5jb20v/cHJlbWl1bS1waG90/by9yZWxheGluZy1o/ZWFkLW1hc3NhZ2Vf/Mjc0Njg5LTQzOTEu/anBnP3NlbXQ9YWlz/X2h5YnJpZCZ3PTc0/MCZxPTgw",
  },
  {
    id: 6,
    title: "Full Body Spa",
    price: "2500",
    duration: "90 min",
    image: "https://imgs.search.brave.com/vgczSyN0kr9AIuluR9BEDg0am7_C5GmT0mX-kwff3S0/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zcGEt/Y2VudGVyLmluL2lt/YWdlcy9zZXJ2aWNl/cy8yLmpwZw",
  },
  {
    id: 7,
    title: "Manicure & Pedicure",
    price: "1000",
    duration: "50 min",
    image: "https://imgs.search.brave.com/7xEn8cNurxZNiIAuaKsZpaknVCWncqeT46ajX2N_DLc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTYv/MjAwLzI5NC9zbWFs/bC9wZWRpY3VyZS1t/YXN0ZXItd29yay1j/bG9zZXVwLW9mLWZl/bWFsZS1mZWV0LWFu/ZC1oYW5kcy1pbi1n/bG92ZXMtd2l0aC1h/LW5haWwtZmlsZS1w/aG90by5qcGc",
  },
  {
    id: 8,
    title: "De-Tan Face Pack",
    price: "450",
    duration: "25 min",
    image: "https://imgs.search.brave.com/guPN6IfUQPjWlugiadXOY-i1gK9wyTpTCf0d2YOaqdo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/c3dhZ21lZS5jb20v/c3RhdGljL3ZlcnNp/b24xNzU4MTAyNTAw/L2Zyb250ZW5kL1N3/YWdtZWUvVGhlbWUv/ZW5fVVMvaW1hZ2Vz/L2JsZWFjaC5qcGc",
  }
];

const Services = () => {
  return (
    <section className="py-24 bg-white" id="services">
      <div className="max-w-[1400px] mx-auto px-6">
        
        {/* === HEADER (Matches Product Section) === */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-serif text-[#3A3430] mb-3">
            Our Services
          </h2>
          <div className="flex items-center justify-center gap-4">
             <div className="hidden md:block w-12 h-[1px] bg-[#EADCC4]"></div>
             <p className="text-[11px] font-bold tracking-[0.3em] text-gray-400 uppercase font-sans">
                Premium Experiences
             </p>
             <div className="hidden md:block w-12 h-[1px] bg-[#EADCC4]"></div>
          </div>
        </div>

        {/* === SERVICES GRID === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {servicesData.map((service) => (
            <ServiceCard 
              key={service.id} 
              {...service} 
              onBook={() => alert(`Opening booking for ${service.title}`)}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Services;