
import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import OrderSummary from "@/components/checkout/OrderSummary";
import { useCart } from "@/contexts/CartContext";
import { OrderDetails } from "@/lib/types";
import { toast } from "sonner";

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (data: OrderDetails) => {
    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setIsLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      // Store order data in localStorage for mock persistence
      const orderId = `ORD-${Date.now()}`;
      const orderData = {
        id: orderId,
        items: cartItems,
        details: data,
        date: new Date().toISOString(),
      };

      try {
        const existingOrders = JSON.parse(localStorage.getItem("orders") || "[]");
        localStorage.setItem(
          "orders",
          JSON.stringify([...existingOrders, orderData])
        );
      } catch (error) {
        console.error("Failed to save order:", error);
      }

      // Clear the cart
      clearCart();
      
      // Navigate to success page
      navigate(`/order-success?id=${orderId}`);
      
      setIsLoading(false);
    }, 2000);
  };

  return (
    <>
      <Helmet>
        <title>Checkout | Indian Auto Emporium</title>
        <meta name="description" content="Complete your luxury car purchase. Secure checkout with multiple payment options." />
      </Helmet>
      
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="font-serif text-3xl md:text-4xl font-bold mb-8">
          Checkout
        </h1>
        
        {cartItems.length === 0 ? (
          <div className="text-center py-16">
            <h2 className="text-2xl font-semibold mb-4">Your cart is empty</h2>
            <p className="text-muted-foreground mb-8">Add some products to your cart and come back to checkout.</p>
            <button
              onClick={() => navigate("/cars")}
              className="bg-primary text-primary-foreground px-6 py-2 rounded-md"
            >
              Browse Cars
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <CheckoutForm onSubmit={handleSubmit} isLoading={isLoading} />
            </div>
            
            <div>
              <OrderSummary />
            </div>
          </div>
        )}
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
};

export default Checkout;
