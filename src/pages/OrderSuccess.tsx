
import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet";
import { useLocation, Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { formatPrice } from "@/lib/data";

interface OrderData {
  id: string;
  date: string;
  details: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pincode: string;
  };
  items: Array<{
    id: string;
    quantity: number;
    car: {
      name: string;
      brand: string;
      price: number;
    };
  }>;
}

const OrderSuccess = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const orderId = queryParams.get("id");
  
  const [orderData, setOrderData] = useState<OrderData | null>(null);
  
  useEffect(() => {
    if (orderId) {
      try {
        const orders = JSON.parse(localStorage.getItem("orders") || "[]");
        const foundOrder = orders.find((order: OrderData) => order.id === orderId);
        
        if (foundOrder) {
          setOrderData(foundOrder);
        }
      } catch (error) {
        console.error("Failed to load order:", error);
      }
    }
  }, [orderId]);
  
  const totalAmount = orderData?.items.reduce(
    (sum, item) => sum + item.car.price * item.quantity, 
    0
  ) || 0;
  
  return (
    <>
      <Helmet>
        <title>Order Successful | Indian Auto Emporium</title>
        <meta name="description" content="Your order has been placed successfully. Thank you for shopping with Indian Auto Emporium." />
      </Helmet>
      
      <Navbar />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto text-center">
          <div className="bg-green-100 dark:bg-green-900/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Check className="h-10 w-10 text-green-600 dark:text-green-400" />
          </div>
          
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-4">
            Order Successfully Placed!
          </h1>
          
          <p className="text-lg mb-8">
            Thank you for your purchase. Your order has been placed and is being processed.
          </p>
          
          {orderData ? (
            <div className="bg-card border border-border rounded-lg shadow-sm p-6 mb-8 text-left">
              <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div>
                  <h3 className="font-medium mb-2">Order Details</h3>
                  <p>Order ID: <span className="font-medium">{orderData.id}</span></p>
                  <p>Date: <span className="font-medium">{new Date(orderData.date).toLocaleString()}</span></p>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Customer Information</h3>
                  <p>{orderData.details.fullName}</p>
                  <p>{orderData.details.email}</p>
                  <p>{orderData.details.phone}</p>
                </div>
              </div>
              
              <div className="mb-6">
                <h3 className="font-medium mb-2">Shipping Address</h3>
                <p>{orderData.details.address}</p>
                <p>{orderData.details.city}, {orderData.details.state}, {orderData.details.pincode}</p>
              </div>
              
              <h3 className="font-medium mb-2">Items</h3>
              <div className="space-y-4 mb-6">
                {orderData.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center">
                    <div>
                      <p className="font-medium">{item.car.brand} {item.car.name}</p>
                      <p className="text-sm text-muted-foreground">Quantity: {item.quantity}</p>
                    </div>
                    <div className="font-medium">
                      {formatPrice(item.car.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="text-right">
                <p className="text-xl font-bold">Total: {formatPrice(totalAmount)}</p>
              </div>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-lg shadow-sm p-6 mb-8">
              <p>Order information not available.</p>
            </div>
          )}
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link to="/">Return to Home</Link>
            </Button>
            
            <Button variant="outline" asChild>
              <Link to="/cars">Continue Shopping</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default OrderSuccess;
