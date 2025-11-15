
import React from "react";
import { formatPrice } from "@/lib/data";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/contexts/CartContext";
import { ScrollArea } from "@/components/ui/scroll-area";

const OrderSummary: React.FC = () => {
  const { cartItems, cartTotal } = useCart();
  
  // Calculate tax (18% GST)
  const tax = cartTotal * 0.18;
  
  // Calculate shipping (free over ₹10 Lakh)
  const shippingCost = cartTotal >= 1000000 ? 0 : 25000;
  
  // Calculate total with tax and shipping
  const totalAmount = cartTotal + tax + shippingCost;
  
  return (
    <div className="bg-muted p-6 rounded-lg">
      <h3 className="text-lg font-semibold mb-4">Order Summary</h3>
      
      <ScrollArea className="h-[300px] pr-4 -mr-4 mb-4">
        {cartItems.map(item => (
          <div key={item.id} className="flex justify-between py-2">
            <div className="flex items-center">
              <div className="w-16 h-12 rounded overflow-hidden mr-3">
                <img
                  src={item.car.imageUrl}
                  alt={item.car.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-medium">{item.car.name}</p>
                <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatPrice(item.car.price * item.quantity)}</p>
            </div>
          </div>
        ))}
      </ScrollArea>
      
      <Separator className="my-4" />
      
      <div className="space-y-2">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>{formatPrice(cartTotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>GST (18%)</span>
          <span>{formatPrice(tax)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>
            {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
          </span>
        </div>
      </div>
      
      <Separator className="my-4" />
      
      <div className="flex justify-between font-semibold text-lg">
        <span>Total Amount</span>
        <span>{formatPrice(totalAmount)}</span>
      </div>
      
      <div className="mt-4 text-sm text-muted-foreground">
        <p>* Free shipping on orders above ₹10 Lakh</p>
        <p>* All prices are inclusive of 18% GST</p>
      </div>
    </div>
  );
};

export default OrderSummary;
