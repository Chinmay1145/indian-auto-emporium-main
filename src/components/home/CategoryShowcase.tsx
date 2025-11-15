
import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    id: "1",
    name: "Hypercars",
    image: "https://images.unsplash.com/photo-1514867644123-6385d58d3cd4?q=80&w=1000&auto=format&fit=crop",
    description: "Experience extreme performance with the world's fastest and most exclusive cars",
    slug: "hypercar",
  },
  {
    id: "2",
    name: "Luxury Cars",
    image: "https://stimg.cardekho.com/images/carexteriorimages/930x620/Rolls-Royce/Rolls-Royce-Phantom/7783/1587206758888/front-left-side-47.jpg?impolicy=resize&imwidth=420",
    description: "Unrivaled comfort and prestige for those who demand the finest",
    slug: "luxury",
  },
  {
    id: "3",
    name: "Electric Vehicles",
    image: "https://images.unsplash.com/photo-1617704548623-340376564e68?q=80&w=1000&auto=format&fit=crop",
    description: "The future of automotive excellence with cutting-edge technology",
    slug: "electric",
  },
];

const CategoryShowcase: React.FC = () => {
  return (
    <section className="container mx-auto px-4 py-16">
      <h2 className="font-serif text-3xl font-bold text-center mb-12">
        Browse by Category
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {categories.map(category => (
          <Link 
            key={category.id} 
            to={`/category/${category.slug}`}
            className="group relative h-72 overflow-hidden rounded-lg shadow-md"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url(${category.image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
            
            <div className="absolute bottom-0 left-0 p-6 text-white">
              <h3 className="font-serif text-2xl font-bold mb-1">
                {category.name}
              </h3>
              <p className="opacity-80 mb-4">
                {category.description}
              </p>
              <span className="inline-flex items-center text-sm font-medium underline underline-offset-2 transition-colors group-hover:text-luxury-gold">
                Explore Category
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryShowcase;
