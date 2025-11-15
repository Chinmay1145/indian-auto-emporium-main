
import React from "react";
import { Helmet } from "react-helmet";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import { Separator } from "@/components/ui/separator";

const About = () => {
  return (
    <>
      <Helmet>
        <title>About Us | Indian Auto Emporium</title>
        <meta name="description" content="Learn about Indian Auto Emporium, India's premier luxury and supercar marketplace. Discover our story, values, and commitment to automotive excellence." />
      </Helmet>
      
      <Navbar />
      <main>
        <div 
          className="relative h-96 bg-cover bg-center"
          style={{ 
            backgroundImage: `url('https://images.unsplash.com/photo-1582639510494-c80b5de9f148?q=80&w=1000&auto=format&fit=crop')`,
            backgroundPosition: 'center 25%'
          }}
        >
          <div className="absolute in-0 bg-black/50 w-full h-full" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white p-6 max-w-3xl">
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">About Us</h1>
              <p className="text-lg md:text-xl">
                India's premier destination for luxury and supercars
              </p>
            </div>
          </div>
        </div>
        
        <section className="container mx-auto px-4 py-16">
          <div className="max-w-3xl mx-auto">
            <h2 className="font-serif text-3xl font-bold mb-6">Our Story</h2>
            
            <p className="mb-4 text-lg">
              Founded in 2018, Indian Auto Emporium began with a vision to transform the luxury automobile market in India. What started as a passion project of three automotive enthusiasts has grown into the country's most prestigious marketplace for exceptional vehicles.
            </p>
            
            <p className="mb-4 text-lg">
              We recognized a gap in the Indian market for a curated, trustworthy platform that caters specifically to luxury and performance car enthusiasts. By combining our expertise in automotive engineering, business, and customer service, we've created a seamless experience for discerning buyers.
            </p>
            
            <p className="mb-8 text-lg">
              Today, we pride ourselves on offering not just extraordinary vehicles, but extraordinary experiences. Each car in our collection is meticulously sourced, comprehensively inspected, and presented with complete transparency.
            </p>
            
            <Separator className="my-10" />
            
            <h2 className="font-serif text-3xl font-bold mb-6">Our Values</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="p-6 border border-border rounded-lg">
                <h3 className="font-serif text-xl font-semibold mb-2">Excellence</h3>
                <p>We represent only the finest automobiles, ensuring every detail meets our exacting standards.</p>
              </div>
              
              <div className="p-6 border border-border rounded-lg">
                <h3 className="font-serif text-xl font-semibold mb-2">Integrity</h3>
                <p>Complete transparency and honesty guide every interaction and transaction.</p>
              </div>
              
              <div className="p-6 border border-border rounded-lg">
                <h3 className="font-serif text-xl font-semibold mb-2">Passion</h3>
                <p>Our deep love for extraordinary automobiles drives everything we do.</p>
              </div>
            </div>
            
            <Separator className="my-10" />
            
            <h2 className="font-serif text-3xl font-bold mb-6">The Experience</h2>
            
            <p className="mb-4 text-lg">
              At Indian Auto Emporium, we understand that purchasing a luxury or performance vehicle is more than a transaction—it's the fulfillment of a dream. Our team of automotive specialists provides personalized attention throughout your journey.
            </p>
            
            <p className="mb-4 text-lg">
              From private viewings and test drives to customization options and delivery logistics, we handle every aspect with meticulous care. Our state-of-the-art showroom in Mumbai offers a sophisticated environment to experience these extraordinary machines.
            </p>
            
            <p className="text-lg">
              Beyond the purchase, we maintain lasting relationships with our clients, offering ongoing support, maintenance recommendations, and exclusive invitations to automotive events and new model unveilings.
            </p>
          </div>
        </section>
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
};

export default About;
