
import React from "react";
import { brands } from "@/lib/data";
import { Link } from "react-router-dom";

const BrandsSection: React.FC = () => {
  // Display a subset of brands
  const displayedBrands = brands.slice(0, 10);
  
  return (
    <section className="bg-muted py-16">
      <div className="container mx-auto px-4">
        <h2 className="font-serif text-3xl font-bold text-center mb-12">
          Featured Brands
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          {displayedBrands.map(brand => (
            <Link 
              key={brand.id} 
              to={`/brand/${brand.name}`}
              className="flex items-center justify-center h-24 glass-effect rounded-lg hover:shadow-lg transition-all hover:scale-105"
            >
              <span className="font-serif font-medium text-lg">{brand.name}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BrandsSection;
