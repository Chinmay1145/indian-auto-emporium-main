
import React from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HeroBanner: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-background">
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?q=80&w=2000&auto=format&fit=crop')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          filter: "brightness(0.4)"
        }}
      />
      
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/30 to-background z-0" />
      
      <div className="container relative z-10 mx-auto px-4 py-32 md:py-40 lg:py-48">
        <div className="max-w-3xl">
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 animate-fade-in">
            Experience Automotive Excellence in India
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 mb-8 animate-fade-in">
            Discover the finest collection of luxury and supercars. Curated with passion, delivered with excellence.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-in">
            <Button size="lg" asChild>
              <Link to="/cars">
                Explore Collection
              </Link>
            </Button>
            
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/20" asChild>
              <Link to="/about">
                Our Story
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroBanner;
