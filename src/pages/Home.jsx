import React from "react";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import Services from "../components/Services";
import Products from "../components/Products";
import NaturalGrooming from "../components/NaturalGrooming";
import BestSeller from "../components/BestSeller";
import AboutSection from "../components/AboutSection";
import Testimonials from "../components/Testimonials"; // Import new component

const Home = () => {
  return (
    <main>
      <Hero />
      <Categories />
      <Services />
      <Products />
      <NaturalGrooming />
      <BestSeller />
      <AboutSection />
      <Testimonials /> {/* Added Here */}
    </main>
  );
};

export default Home;