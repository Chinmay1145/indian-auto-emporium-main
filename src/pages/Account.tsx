import React, { useEffect, useMemo, useState } from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { User, ShoppingBag, Settings } from "lucide-react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { formatPrice } from "@/lib/data";

const Account: React.FC = () => {
  const { currentUser, isAuthenticated, logout, deleteAccount } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("orders");
      const all = raw ? JSON.parse(raw) : [];
      setOrders(all);
    } catch {
      setOrders([]);
    }
  }, []);

  const userOrders = useMemo(() => {
    if (!isAuthenticated) return [];
    return orders.filter(o => o?.details?.email && o.details.email.toLowerCase() === currentUser?.email.toLowerCase());
  }, [orders, isAuthenticated, currentUser]);

  return (
    <>
      <Helmet>
        <title>My Account | Indian Auto Emporium</title>
        <meta
          name="description"
          content="Access and manage your account information, orders, and preferences at Indian Auto Emporium."
        />
      </Helmet>

      <Navbar />
      <main className="container mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="font-serif text-4xl font-bold mb-2">My Account</h1>
          <p className="text-muted-foreground text-lg">
            Manage your profile, check your order history, and adjust your settings — all in one place.
          </p>
        </div>

        <Tabs defaultValue="profile" className="max-w-4xl mx-auto w-full">
          {/* Tab Header */}
          <TabsList className="flex justify-center mb-8 bg-muted/50 p-2 rounded-xl">
            <TabsTrigger
              value="profile"
              className="flex items-center gap-2 px-4 py-2 text-sm md:text-base"
            >
              <User size={18} /> Profile
            </TabsTrigger>
            <TabsTrigger
              value="orders"
              className="flex items-center gap-2 px-4 py-2 text-sm md:text-base"
            >
              <ShoppingBag size={18} /> Orders
            </TabsTrigger>
            <TabsTrigger
              value="settings"
              className="flex items-center gap-2 px-4 py-2 text-sm md:text-base"
            >
              <Settings size={18} /> Settings
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card className="shadow-lg border border-border/60">
              <CardHeader className="pb-2">
                <CardTitle className="font-serif text-2xl">Profile Information</CardTitle>
              </CardHeader>
              <Separator className="mb-4" />
              <CardContent className="text-muted-foreground space-y-3">
                <p><span className="font-medium text-foreground">Name:</span> {isAuthenticated ? currentUser?.name : "Guest User"}</p>
                <p><span className="font-medium text-foreground">Email:</span> {isAuthenticated ? currentUser?.email : "guest@example.com"}</p>
                <p><span className="font-medium text-foreground">Status:</span> {isAuthenticated ? "Signed in" : "Not signed in"}</p>
                {!isAuthenticated ? (
                  <Link to="/login"><Button variant="default" className="mt-4">Sign In</Button></Link>
                ) : (
                  <div className="flex gap-3 mt-4">
                    <Button variant="outline" onClick={logout}>Log Out</Button>
                    <Button variant="destructive" onClick={deleteAccount}>Delete Account</Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders">
            <Card className="shadow-lg border border-border/60">
              <CardHeader className="pb-2">
                <CardTitle className="font-serif text-2xl">Your Orders</CardTitle>
              </CardHeader>
              <Separator className="mb-4" />
              <CardContent className="text-muted-foreground space-y-3">
                {!isAuthenticated && (
                  <div className="space-y-3">
                    <p>Sign in to view your orders.</p>
                    <Link to="/login"><Button variant="outline">Sign In</Button></Link>
                  </div>
                )}
                {isAuthenticated && userOrders.length === 0 && (
                  <div className="space-y-3">
                    <p>You haven’t placed any orders yet.</p>
                    <Link to="/cars"><Button variant="outline">Browse Cars</Button></Link>
                  </div>
                )}
                {isAuthenticated && userOrders.length > 0 && (
                  <div className="space-y-4">
                    {userOrders.map((o) => (
                      <div key={o.id} className="flex items-center justify-between border rounded-lg p-3">
                        <div>
                          <p className="font-medium">Order {o.id}</p>
                          <p className="text-sm">{new Date(o.date).toLocaleString()}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{formatPrice(o.items.reduce((sum: number, it: any) => sum + (it.car?.price || 0) * (it.quantity || 1), 0))}</p>
                          <Link to={`/order-success?id=${o.id}`}><Button variant="ghost">View</Button></Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings">
            <Card className="shadow-lg border border-border/60">
              <CardHeader className="pb-2">
                <CardTitle className="font-serif text-2xl">Account Settings</CardTitle>
              </CardHeader>
              <Separator className="mb-4" />
              <CardContent className="text-muted-foreground space-y-4">
                <p>Manage your account preferences and update your information.</p>
                <div className="space-y-3">
                  {!isAuthenticated && <Link to="/login"><Button variant="outline" className="w-full sm:w-auto">Sign In</Button></Link>}
                  {isAuthenticated && <Button variant="destructive" className="w-full sm:w-auto" onClick={deleteAccount}>Delete Account</Button>}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <Footer />
      <CartDrawer />
    </>
  );
};

export default Account;
