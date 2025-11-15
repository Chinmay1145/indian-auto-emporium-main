
import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, User, Sun, Moon, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";
import { useTheme } from "@/components/theme-provider";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface NavbarProps {
  onSearchChange?: (value: string) => void;
  searchQuery?: string;
  className?: string;
}

const Navbar: React.FC<NavbarProps> = ({ 
  onSearchChange, 
  searchQuery = "", 
  className 
}) => {
  const { cartCount, setIsCartOpen } = useCart();
  const { theme, setTheme } = useTheme();

  const handleThemeToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <nav className={cn(
      "sticky top-0 z-50 w-full border-b border-border bg-background/80 backdrop-blur-sm",
      className
    )}>
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-serif font-bold bg-gradient-to-r from-luxury-gold to-luxury-red bg-clip-text text-transparent">
              Indian Auto Emporium
            </span>
          </Link>
        </div>

        <div className="hidden lg:flex flex-1 max-w-md mx-auto">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search luxury vehicles..."
              className="pl-10 pr-4 py-2 w-full rounded-full"
              value={searchQuery}
              onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
            />
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleThemeToggle}
            className="rounded-full"
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
            <span className="sr-only">Toggle theme</span>
          </Button>

          <Link to="/account">
            <Button variant="ghost" size="icon" className="rounded-full">
              <User className="h-5 w-5" />
              <span className="sr-only">Account</span>
            </Button>
          </Link>

          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full relative"
            onClick={() => setIsCartOpen(true)}
          >
            <ShoppingCart className="h-5 w-5" />
            <span className="sr-only">Cart</span>
            {cartCount > 0 && (
              <Badge variant="destructive" className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 rounded-full">
                {cartCount}
              </Badge>
            )}
          </Button>
        </div>
      </div>
      
      <div className="lg:hidden container mx-auto px-4 pb-3">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            type="text"
            placeholder="Search luxury vehicles..."
            className="pl-10 pr-4 py-2 w-full rounded-full"
            value={searchQuery}
            onChange={(e) => onSearchChange && onSearchChange(e.target.value)}
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
