
import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CarGrid from "@/components/product/CarGrid";
import Filters from "@/components/product/Filters";
import { cars } from "@/lib/data";
import { Car } from "@/lib/types";

const CarsPage = () => {
  const [filteredCars, setFilteredCars] = useState<Car[]>(cars);
  const [searchQuery, setSearchQuery] = useState("");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(350000000);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);

  useEffect(() => {
    let result = [...cars];

    // Apply search filter
    if (searchQuery.trim() !== "") {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        car =>
          car.name.toLowerCase().includes(query) ||
          car.brand.toLowerCase().includes(query) ||
          car.description.toLowerCase().includes(query)
      );
    }

    // Apply price filter
    result = result.filter(
      car => car.price >= minPrice && car.price <= maxPrice
    );

    // Apply category filter
    if (selectedCategories.length > 0) {
      result = result.filter(car =>
        selectedCategories.some(category => car.category.includes(category))
      );
    }

    // Apply brand filter
    if (selectedBrands.length > 0) {
      result = result.filter(car => selectedBrands.includes(car.brand));
    }

    setFilteredCars(result);
  }, [searchQuery, minPrice, maxPrice, selectedCategories, selectedBrands]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category)
        ? prev.filter(cat => cat !== category)
        : [...prev, category]
    );
  };

  const handleBrandChange = (brand: string) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const handleResetFilters = () => {
    setMinPrice(0);
    setMaxPrice(350000000);
    setSelectedCategories([]);
    setSelectedBrands([]);
    setSearchQuery("");
  };

  return (
    <>
      <Helmet>
        <title>Browse All Cars | Indian Auto Emporium</title>
        <meta name="description" content="Explore our extensive collection of luxury and performance vehicles. Filter by brand, price, and categories to find your dream car." />
      </Helmet>
      
      <Navbar searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <main className="container mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8">
          Exclusive Collection
        </h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:sticky top-24 h-fit">
            <Filters
              minPrice={minPrice}
              maxPrice={maxPrice}
              selectedCategories={selectedCategories}
              selectedBrands={selectedBrands}
              onPriceChange={(min, max) => {
                setMinPrice(min);
                setMaxPrice(max);
              }}
              onCategoryChange={handleCategoryChange}
              onBrandChange={handleBrandChange}
              onResetFilters={handleResetFilters}
            />
          </aside>
          
          <div className="lg:col-span-3">
            <div className="mb-6 flex justify-between items-center">
              <p className="text-muted-foreground">
                Showing {filteredCars.length} of {cars.length} vehicles
              </p>
            </div>
            
            <CarGrid cars={filteredCars} />
          </div>
        </div>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
};

export default CarsPage;
