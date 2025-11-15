
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useParams } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CarGrid from "@/components/product/CarGrid";
import { cars } from "@/lib/data";
import { Car } from "@/lib/types";

const BrandPage = () => {
  const { brandName } = useParams<{ brandName: string }>();
  const [filteredCars, setFilteredCars] = useState<Car[]>([]);
  
  useEffect(() => {
    if (brandName) {
      const filtered = cars.filter(car => 
        car.brand.toLowerCase() === brandName.toLowerCase()
      );
      setFilteredCars(filtered);
    }
  }, [brandName]);
  
  return (
    <>
      <Helmet>
        <title>{brandName} Collection | Indian Auto Emporium</title>
        <meta name="description" content={`Browse our exclusive collection of ${brandName} luxury vehicles. Find your dream car at Indian Auto Emporium.`} />
      </Helmet>
      
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
          {brandName} Collection
        </h1>
        
        <p className="text-muted-foreground mb-8">
          Browse our exclusive collection of {brandName} vehicles.
        </p>
        
        {filteredCars.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-4">No cars found</h2>
            <p className="text-muted-foreground">
              We don't have any {brandName} vehicles in our collection at the moment.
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

export default BrandPage;
