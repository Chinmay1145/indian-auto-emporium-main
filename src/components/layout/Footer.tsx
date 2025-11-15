
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4">Indian Auto Emporium</h3>
            <p className="text-muted-foreground">
              Experience the epitome of automotive luxury with India's premier supercar marketplace.
            </p>
          </div>
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">Home</Link></li>
              <li><Link to="/cars" className="text-muted-foreground hover:text-foreground transition-colors">All Cars</Link></li>
              <li><Link to="/about" className="text-muted-foreground hover:text-foreground transition-colors">About</Link></li>
              <li><Link to="/contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/category/hypercar" className="text-muted-foreground hover:text-foreground transition-colors">Hypercars</Link></li>
              <li><Link to="/category/supercar" className="text-muted-foreground hover:text-foreground transition-colors">Supercars</Link></li>
              <li><Link to="/category/luxury" className="text-muted-foreground hover:text-foreground transition-colors">Luxury Cars</Link></li>
              <li><Link to="/category/electric" className="text-muted-foreground hover:text-foreground transition-colors">Electric Cars</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4">Contact</h4>
            <address className="not-italic text-muted-foreground">
              <p>123 Luxury Lane</p>
              <p>Mumbai, Maharashtra 400001</p>
              <p className="mt-2">Email: info@indianautoemporium.com</p>
              <p>Phone: +91 98765 43210</p>
            </address>
          </div>
        </div>
        <div className="border-t border-border mt-8 pt-8 flex flex-col md:flex-row justify-between text-muted-foreground text-sm">
          <p>&copy; 2025 Indian Auto Emporium. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/privacy" className="hover:text-foreground transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-foreground transition-colors">Terms of Service</Link>
            <Link to="/shipping" className="hover:text-foreground transition-colors">Shipping Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
