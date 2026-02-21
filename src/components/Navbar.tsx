import { useCart } from "@/context/CartContext";
import { ShoppingCart, LayoutDashboard } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { totalItems, setIsCartOpen } = useCart();

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-nav border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <button onClick={() => scrollTo("hero")} className="font-display text-xl font-bold text-foreground">
          <span className="gold-gradient">Brew</span> & Bite
        </button>

        <div className="hidden md:flex items-center gap-8">
          {["Menu", "Reservation", "About"].map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item.toLowerCase())}
              className="text-sm font-body text-muted-foreground hover:text-foreground transition-colors"
            >
              {item}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Link
            to="/dashboard"
            className="p-2 text-muted-foreground hover:text-primary transition-colors"
            title="Dashboard"
          >
            <LayoutDashboard className="w-5 h-5" />
          </Link>
          <button
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 text-foreground hover:text-primary transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-body font-bold">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
