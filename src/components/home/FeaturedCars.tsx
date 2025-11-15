
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ChevronRight } from "lucide-react";
import { cars } from "@/lib/data";
import CarGrid from "@/components/product/CarGrid";

const FeaturedCars: React.FC = () => {
  const featuredCars = cars.filter(car => car.featured).slice(0, 4);
  
  return (
    <section className="container mx-auto px-4 py-16">
      <div className="flex justify-between items-center mb-8">
        <h2 className="font-serif text-3xl font-bold">Featured Vehicles</h2>
        <Button variant="link" size="sm" asChild className="font-medium">
          <Link to="/cars" className="flex items-center">
            View all <ChevronRight className="h-4 w-4 ml-1" />
          </Link>
        </Button>
      </div>
      
      <CarGrid cars={featuredCars} />
    </section>
  );
};

export default FeaturedCars;
