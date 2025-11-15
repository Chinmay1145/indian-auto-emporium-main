
import React, { createContext, useContext, useEffect, useState } from "react";
import { toast } from "sonner";
import { Car, CartItem } from "@/lib/types";

interface CartContextProps {
  cartItems: CartItem[];
  addToCart: (car: Car, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextProps>({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  updateQuantity: () => {},
  clearCart: () => {},
  cartCount: 0,
  cartTotal: 0,
  isCartOpen: false,
  setIsCartOpen: () => {}
});

export const useCart = () => useContext(CartContext);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on initial render
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart));
      } catch (error) {
        console.error("Failed to parse cart from localStorage:", error);
      }
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (car: Car, quantity: number = 1) => {
    if (quantity <= 0) return;

    const existingItem = cartItems.find(item => item.id === car.id);
    
    if (existingItem) {
      const newQuantity = existingItem.quantity + quantity;
      
      if (newQuantity > car.stock) {
        toast.error(`Sorry, only ${car.stock} units available`);
        return;
      }
      
      updateQuantity(car.id, newQuantity);
      toast.success(`Updated ${car.name} quantity in cart`);
    } else {
      setCartItems([...cartItems, { id: car.id, quantity, car }]);
      toast.success(`Added ${car.name} to cart`);
    }
    
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    const item = cartItems.find(item => item.id === id);
    if (item) {
      setCartItems(cartItems.filter(item => item.id !== id));
      toast.info(`Removed ${item.car.name} from cart`);
    }
  };

  const updateQuantity = (id: string, quantity: number) => {
    const item = cartItems.find(item => item.id === id);
    
    if (!item) return;
    
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    if (quantity > item.car.stock) {
      toast.error(`Sorry, only ${item.car.stock} units available`);
      return;
    }
    
    setCartItems(
      cartItems.map(item => 
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
    toast.info("Cart cleared");
  };

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  
  const cartTotal = cartItems.reduce(
    (total, item) => total + (item.car.price * item.quantity), 
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
        isCartOpen,
        setIsCartOpen
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
