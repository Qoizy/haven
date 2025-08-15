import React from "react";
import Navbar from "./components/navbar";
import HeroSection from "./components/Hero";
import OurStory from "./components/OurStory";
import SpaceSection from "./components/SpaceSection";
import Features from "./components/Features";
import Testimonials from "./components/Testimonials";
import PricingSection from "./components/PricingSection";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import "./index.css";

function App() {
  return (
    <>
      <Navbar />
      <HeroSection />
      <OurStory />
      <SpaceSection />
      <Features />
      <Testimonials />
      <PricingSection />
      <CTA />
      <Footer />
    </>
  );
}

export default App;
