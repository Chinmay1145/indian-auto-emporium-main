
import React from "react";
import { Link } from "react-router-dom";
import { Car } from "@/lib/types";
import { formatCompactPrice, formatPrice } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart, BadgeIndianRupee } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CarCardProps {
  car: Car;
}

const CarCard: React.FC<CarCardProps> = ({ car }) => {
  const { addToCart } = useCart();
  const discountedPrice = car.discountPercentage 
    ? car.price * (1 - car.discountPercentage / 100) 
    : car.price;
  
  return (
    <div className="luxury-card group h-full flex flex-col">
      <div className="relative aspect-[16/9]">
        <Link to={`/car/${car.id}`}>
          <img 
            src={car.imageUrl} 
            alt={car.name} 
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </Link>
        
        {car.featured && (
          <Badge 
            variant="secondary" 
            className="absolute top-2 left-2 bg-luxury-gold text-black font-bold"
          >
            Featured
          </Badge>
        )}
        
        {car.stock <= 3 && car.stock > 0 && (
          <Badge 
            variant="destructive" 
            className="absolute top-2 right-2"
          >
            Only {car.stock} left
          </Badge>
        )}
        
        {car.stock === 0 && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="text-white font-bold text-lg">Sold Out</span>
          </div>
        )}
      </div>
      
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <Link to={`/car/${car.id}`}>
              <h3 className="font-serif text-lg font-medium hover:text-luxury-gold transition-colors">
                {car.name}
              </h3>
            </Link>
            
            <div className="flex items-center">
              <BadgeIndianRupee className="h-4 w-4 text-luxury-gold mr-1" />
              <span className="font-semibold">
                {formatCompactPrice(discountedPrice)}
              </span>
            </div>
          </div>
          
          <p className="text-sm text-muted-foreground mb-2">{car.brand}</p>
          
          <div className="flex gap-2 flex-wrap mb-3">
            {car.category.slice(0, 2).map((cat, index) => (
              <Badge key={index} variant="outline" className="text-xs">
                {cat}
              </Badge>
            ))}
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mb-4">
            <div className="flex items-center gap-1">
              <span className="font-medium">Engine:</span> {car.engine}
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium">0-100:</span> {car.acceleration}s
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium">Top Speed:</span> {car.topSpeed} km/h
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium">Transmission:</span> {car.transmission}
            </div>
          </div>
        </div>
        
        <div>
          {car.discountPercentage > 0 && (
            <div className="flex items-center text-sm mb-2">
              <span className="line-through text-muted-foreground mr-2">
                {formatPrice(car.price)}
              </span>
              <Badge variant="destructive">
                Save {car.discountPercentage}%
              </Badge>
            </div>
          )}
          
          <Button 
            className="w-full"
            onClick={() => addToCart(car)}
            disabled={car.stock === 0}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            {car.stock === 0 ? "Sold Out" : "Add to Cart"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
