import React from "react";
import { Helmet } from "react-helmet";
import { FileText, Shield, ShoppingBag, UserX, Scale } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { Separator } from "@/components/ui/separator";

const Terms: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Terms of Service | Indian Auto Emporium</title>
        <meta
          name="description"
          content="Review Indian Auto Emporium's Terms of Service governing the use of our platform and services."
        />
      </Helmet>

      <Navbar />

      <main className="relative overflow-hidden">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Terms of Service
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Please review our terms carefully before using Indian Auto Emporium’s services and
              website.
            </p>
          </div>
        </section>

        {/* Decorative Background (Optional Luxury Touch) */}
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('/luxury-pattern.png')] bg-cover bg-center" />

        {/* Terms Section */}
        <section className="container mx-auto px-6 py-16 max-w-4xl">
          <div className="space-y-10">
            {/* Section: Acceptance of Terms */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <FileText className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Acceptance of Terms</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                By accessing or using our website, you agree to these Terms of Service along with our{" "}
                <a
                  href="/privacy"
                  className="text-primary hover:underline transition-colors font-medium"
                >
                  Privacy Policy
                </a>
                . If you do not agree, please refrain from using our services.
              </p>
            </div>

            <Separator />

            {/* Section: Purchases and Pricing */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <ShoppingBag className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Purchases & Pricing</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                All prices, availability, and specifications are subject to change without notice.
                Orders are confirmed only after successful verification and may require additional
                documentation for high-value transactions.
              </p>
            </div>

            <Separator />

            {/* Section: User Conduct */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <UserX className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">User Conduct</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Users agree not to engage in unauthorized access, fraudulent activities, or actions
                that may disrupt platform functionality. Violation of these terms may result in
                suspension or permanent account termination.
              </p>
            </div>

            <Separator />

            {/* Section: Limitation of Liability */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Limitation of Liability</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Indian Auto Emporium shall not be held liable for any indirect, incidental, or
                consequential damages arising from your use of our site, except as mandated by law.
              </p>
            </div>

            <Separator />

            {/* Section: Changes to Terms */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Scale className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Changes to Terms</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                We may update these Terms periodically to reflect legal, operational, or business
                updates. Continued use of our website after such updates signifies acceptance of the
                revised Terms of Service.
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

export default Terms;
