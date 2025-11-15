
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CarGrid from "@/components/product/CarGrid";
import { cars } from "@/lib/data";
import { Car } from "@/lib/types";

const CategoryPage = () => {
  const { categoryName } = useParams<{ categoryName: string }>();
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  
  useEffect(() => {
    if (categoryName) {
      const normalizedCategory = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
      const filtered = cars.filter(car => 
        car.category.some(cat => 
          cat.toLowerCase() === categoryName.toLowerCase()
        )
      );
      setFilteredCars(filtered);
    }
  }, [categoryName]);
  
  const categoryTitle = categoryName 
    ? categoryName.charAt(0).toUpperCase() + categoryName.slice(1) 
    : "Category";
  
  return (
    <>
      <Helmet>
        <title>{categoryTitle} Collection | Indian Auto Emporium</title>
        <meta name="description" content={`Browse our exclusive collection of ${categoryTitle.toLowerCase()} luxury vehicles. Find your dream car at Indian Auto Emporium.`} />
      </Helmet>
      
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
          {categoryTitle} Collection
        </h1>
        
        <p className="text-muted-foreground mb-8">
          Browse our exclusive collection of {categoryTitle.toLowerCase()} vehicles.
        </p>
        
        {filteredCars.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-4">No cars found</h2>
            <p className="text-muted-foreground">
              We don't have any {categoryTitle.toLowerCase()} vehicles in our collection at the moment.
            </p>
          </div>
        ) : (
          <CarGrid cars={filteredCars} />
        )}
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
};

export default CategoryPage;
