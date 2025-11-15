import React from "react";
import { Helmet } from "react-helmet";
import { ShieldCheck, Database, Share2, Lock, UserCheck } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { Separator } from "@/components/ui/separator";

const Privacy: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Privacy Policy | Indian Auto Emporium</title>
        <meta
          name="description"
          content="Read Indian Auto Emporium's Privacy Policy to understand how we collect, use, and protect your information."
        />
      </Helmet>

      <Navbar />

      <main className="relative overflow-hidden">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white py-20">
          <div className="container mx-auto px-6 text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4 tracking-tight">
              Privacy Policy
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Your privacy matters. Learn how we collect, use, and protect your personal
              information with complete transparency.
            </p>
          </div>
        </section>

        {/* Optional background luxury texture */}
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[url('/luxury-pattern.png')] bg-cover bg-center" />

        {/* Main Content */}
        <section className="container mx-auto px-6 py-16 max-w-4xl">
          <div className="space-y-10">
            {/* Information We Collect */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Database className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">
                  Information We Collect
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                We may collect personal details such as your name, email, phone number, address,
                and purchase preferences when you browse, create an account, or place an order.
                Non-personal data such as browser type, IP address, and site interactions may
                also be collected for analytics and performance optimization.
              </p>
            </div>

            <Separator />

            {/* How We Use Information */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Share2 className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">
                  How We Use Information
                </h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                We use your information to process orders, provide customer support, personalize
                recommendations, enhance your shopping experience, and send essential updates
                related to your purchases or account.
              </p>
            </div>

            <Separator />

            {/* Data Sharing */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <ShieldCheck className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Data Sharing</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                We never sell your data. Information may be shared only with trusted partners
                involved in payment processing, logistics, and fraud prevention—strictly for
                fulfilling your order and ensuring regulatory compliance.
              </p>
            </div>

            <Separator />

            {/* Security */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <Lock className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Security</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                We employ robust technical and organizational measures to protect your data
                against unauthorized access, alteration, or loss. While no method is completely
                infallible, our systems are continually reviewed and updated for maximum security.
              </p>
            </div>

            <Separator />

            {/* Your Rights */}
            <div className="group transition-all duration-300 hover:scale-[1.01] hover:bg-muted/40 p-4 rounded-xl">
              <div className="flex items-center gap-3 mb-3">
                <UserCheck className="text-primary w-6 h-6 group-hover:rotate-3 transition-transform" />
                <h2 className="font-serif text-2xl font-semibold">Your Rights</h2>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                You have the right to access, correct, or delete your personal information.
                To exercise these rights or request more information, please reach out via the{" "}
                <a
                  href="/contact"
                  className="text-primary hover:underline transition-colors font-medium"
                >
                  Contact
                </a>{" "}
                page. We will respond promptly and transparently.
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

export default Privacy;
