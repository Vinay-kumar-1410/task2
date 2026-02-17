import { useState } from "react";
import { MENU_ITEMS, CATEGORIES, MenuItem } from "@/data/menu";
import { useCart } from "@/context/CartContext";
import { Plus } from "lucide-react";

const MenuItemCard = ({ item }: { item: MenuItem }) => {
  const { addItem } = useCart();

  return (
    <div className="menu-card group">
      {/* Emoji as visual */}
      <div className="h-32 flex items-center justify-center bg-secondary/50 text-5xl">
        {item.emoji}
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-display font-semibold text-foreground">{item.name}</h3>
            {item.description && (
              <p className="text-xs text-muted-foreground mt-1">{item.description}</p>
            )}
          </div>
          <span className="font-body font-bold text-primary whitespace-nowrap">₹{item.price}</span>
        </div>
        <button
          onClick={() => addItem(item)}
          className="mt-3 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-secondary text-secondary-foreground hover:bg-primary hover:text-primary-foreground transition-all duration-300 text-sm font-body font-medium"
        >
          <Plus className="w-4 h-4" /> Add to Cart
        </button>
      </div>
    </div>
  );
};

const MenuSection = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? MENU_ITEMS
    : MENU_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <section id="menu" className="py-20 px-4">
      <div className="container mx-auto">
        <h2 className="text-3xl md:text-5xl font-display font-bold text-center text-foreground mb-2">
          Our <span className="gold-gradient">Menu</span>
        </h2>
        <p className="text-center text-muted-foreground font-body mb-10">
          Freshly prepared, just for you
        </p>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`category-badge ${activeCategory === cat ? "active" : ""}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filtered.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default MenuSection;
