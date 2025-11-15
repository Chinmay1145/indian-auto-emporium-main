import React from "react";
import { Helmet } from "react-helmet";
import { Truck, MapPin, Clock, ShieldCheck } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { Separator } from "@/components/ui/separator";

const Shipping: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Shipping Policy | Indian Auto Emporium</title>
        <meta
          name="description"
          content="Understand our premium shipping timelines, logistics coverage, and delivery procedures for luxury vehicles at Indian Auto Emporium."
        />
      </Helmet>

      <Navbar />

      <main className="relative overflow-hidden">
        <section className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">Shipping Policy</h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Experience hassle-free, insured, and timely delivery for every luxury vehicle purchase.
            </p>
          </div>
        </section>

        <section className="container mx-auto px-6 py-16 max-w-4xl">
          <div className="space-y-10">
            <div className="group">
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="text-primary w-6 h-6 group-hover:scale-110 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Delivery Coverage</h2>
              </div>
              <p className="text-muted-foreground">
                We coordinate secure transport across major Indian cities and select international destinations through trusted logistics partners. Each vehicle is handled with precision to ensure pristine delivery.
              </p>
            </div>

            <Separator />

            <div className="group">
              <div className="flex items-center gap-3 mb-2">
                <Clock className="text-primary w-6 h-6 group-hover:scale-110 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Timelines</h2>
              </div>
              <p className="text-muted-foreground">
                Delivery timelines vary depending on model availability, location, and documentation. On average, vehicles are delivered within <strong>7–21 business days</strong> after verification and payment confirmation.
              </p>
            </div>

            <Separator />

            <div className="group">
              <div className="flex items-center gap-3 mb-2">
                <Truck className="text-primary w-6 h-6 group-hover:scale-110 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Shipping & Handling Fees</h2>
              </div>
              <p className="text-muted-foreground">
                Fees are calculated based on distance, vehicle type, and insurance requirements. A transparent quote is displayed during checkout for complete clarity.
              </p>
            </div>

            <Separator />

            <div className="group">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="text-primary w-6 h-6 group-hover:scale-110 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Inspection & Handover</h2>
              </div>
              <p className="text-muted-foreground">
                Each vehicle undergoes a <strong>comprehensive pre-delivery inspection</strong>. During handover, customers receive all documentation, keys, and a guided overview of the vehicle’s premium features.
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <CartDrawer />
    </>
  );
};

export default Shipping;
