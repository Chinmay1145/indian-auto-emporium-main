
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import { ShoppingCart, Check, BadgeIndianRupee } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { cars, formatPrice, formatCompactPrice } from "@/lib/data";
import { useCart } from "@/contexts/CartContext";
import { Car } from "@/lib/types";
import { Separator } from "@/components/ui/separator";
import CarGrid from "@/components/product/CarGrid";

const CarDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [car, setCar] = useState<Car | null>(null);
  const [relatedCars, setRelatedCars] = useState<Car[]>([]);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();
  
  useEffect(() => {
    // Find the car by id
    const foundCar = cars.find(c => c.id === id);
    
    if (foundCar) {
      setCar(foundCar);
      
      // Find related cars of the same brand or category
      const related = cars.filter(c => 
        c.id !== id && (
          c.brand === foundCar.brand || 
          c.category.some(cat => foundCar.category.includes(cat))
        )
      ).slice(0, 4);
      
      setRelatedCars(related);
    }
    
    // Reset quantity when car changes
    setQuantity(1);
    
    // Scroll to top when car changes
    window.scrollTo(0, 0);
  }, [id]);
  
  if (!car) {
    return (
      <>
        <Navbar />
        <main className="container mx-auto px-4 py-16">
          <div className="text-center">
            <h1 className="font-serif text-3xl font-bold mb-4">Car Not Found</h1>
            <p className="text-muted-foreground mb-6">The car you're looking for doesn't exist or has been removed.</p>
            <Button asChild>
              <Link to="/cars">Browse All Cars</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }
  
  const discountedPrice = car.discountPercentage 
    ? car.price * (1 - car.discountPercentage / 100) 
    : car.price;
  
  const handleAddToCart = () => {
    addToCart(car, quantity);
  };
  
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity >= 1 && newQuantity <= car.stock) {
      setQuantity(newQuantity);
    }
  };
  
  return (
    <>
      <Helmet>
        <title>{car.name} | Indian Auto Emporium</title>
        <meta name="description" content={`Experience the ${car.name}. ${car.description.slice(0, 150)}...`} />
      </Helmet>
      
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-3/5">
            <div className="aspect-[16/9] overflow-hidden rounded-lg relative mb-4">
              <img src={car.imageUrl} alt={car.name} className="w-full h-full object-cover" />
              
              {car.featured && (
                <Badge 
                  variant="secondary" 
                  className="absolute top-4 left-4 bg-luxury-gold text-black font-bold"
                >
                  Featured
                </Badge>
              )}
              
              {car.stock <= 3 && car.stock > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute top-4 right-4"
                >
                  Only {car.stock} left
                </Badge>
              )}
              
              {car.stock === 0 && (
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">Sold Out</span>
                </div>
              )}
            </div>
          </div>
          
          <div className="lg:w-2/5">
            <div className="mb-2">
              <Link to={`/brand/${car.brand}`} className="text-sm text-muted-foreground hover:text-foreground">
                {car.brand}
              </Link>
            </div>
            
            <h1 className="font-serif text-3xl md:text-4xl font-bold mb-2">
              {car.name}
            </h1>
            
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                {car.category.map((category, index) => (
                  <Badge key={index} variant="outline">
                    {category}
                  </Badge>
                ))}
              </div>
              
              {car.discountPercentage > 0 ? (
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold flex items-center">
                    <BadgeIndianRupee className="h-5 w-5 text-luxury-gold mr-1" />
                    {formatPrice(discountedPrice)}
                  </span>
                  <span className="text-xl line-through text-muted-foreground">
                    {formatPrice(car.price)}
                  </span>
                  <Badge variant="destructive">
                    Save {car.discountPercentage}%
                  </Badge>
                </div>
              ) : (
                <span className="text-3xl font-bold flex items-center">
                  <BadgeIndianRupee className="h-5 w-5 text-luxury-gold mr-1" />
                  {formatPrice(car.price)}
                </span>
              )}
            </div>
            
            <p className="text-muted-foreground mb-8">
              {car.description}
            </p>
            
            <div className="grid grid-cols-2 gap-y-4 mb-8">
              <div>
                <span className="text-muted-foreground">Engine</span>
                <p className="font-medium">{car.engine}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Top Speed</span>
                <p className="font-medium">{car.topSpeed} km/h</p>
              </div>
              <div>
                <span className="text-muted-foreground">0-100 km/h</span>
                <p className="font-medium">{car.acceleration}s</p>
              </div>
              <div>
                <span className="text-muted-foreground">Transmission</span>
                <p className="font-medium">{car.transmission}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Fuel Type</span>
                <p className="font-medium">{car.fuel}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Seating</span>
                <p className="font-medium">{car.seatingCapacity} seats</p>
              </div>
            </div>
            
            <div className="mb-8">
              <h3 className="font-medium mb-2">Available Colors</h3>
              <div className="flex gap-2">
                {car.color.map((color, index) => (
                  <Badge key={index} variant="outline">
                    {color}
                  </Badge>
                ))}
              </div>
            </div>
            
            {car.stock > 0 ? (
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="flex items-center mr-4">
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => handleQuantityChange(quantity - 1)}
                      disabled={quantity <= 1}
                    >
                      -
                    </Button>
                    <span className="mx-4 font-medium w-6 text-center">{quantity}</span>
                    <Button 
                      variant="outline" 
                      size="icon"
                      onClick={() => handleQuantityChange(quantity + 1)}
                      disabled={quantity >= car.stock}
                    >
                      +
                    </Button>
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    {car.stock} units available
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <Button 
                    className="flex-1"
                    onClick={handleAddToCart}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    Add to Cart
                  </Button>
                  
                  <Button 
                    className="flex-1"
                    variant="secondary"
                    asChild
                  >
                    <Link to="/checkout">Buy Now</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <Button className="w-full" disabled>
                Sold Out
              </Button>
            )}
          </div>
        </div>
        
        {relatedCars.length > 0 && (
          <section className="mt-16">
            <h2 className="font-serif text-2xl font-bold mb-6">You may also like</h2>
            <CarGrid cars={relatedCars} />
          </section>
        )}
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
};

export default CarDetails;
