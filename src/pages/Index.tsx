
import React from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import HeroBanner from "@/components/home/HeroBanner";
import FeaturedCars from "@/components/home/FeaturedCars";
import CategoryShowcase from "@/components/home/CategoryShowcase";
import BrandsSection from "@/components/home/BrandsSection";
import Testimonials from "@/components/home/Testimonials";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Indian Auto Emporium | Luxury & Supercar Marketplace</title>
        <meta name="description" content="Experience the finest collection of luxury and supercars in India. Explore exotic brands like Ferrari, Lamborghini, Bugatti, and more." />
      </Helmet>
      
      <Navbar />
      <main>
        <HeroBanner />
        <FeaturedCars />
        <CategoryShowcase />
        <BrandsSection />
        <Testimonials />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
};

export default Index;
