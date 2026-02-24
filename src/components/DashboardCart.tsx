import { useCart } from "@/context/CartContext";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";

const DashboardCart = () => {
  const { items, updateQuantity, removeItem, totalPrice } = useCart();

  const subtotal = totalPrice;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  if (items.length === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 text-center">
        <ShoppingBag className="w-10 h-10 mx-auto mb-2 text-muted-foreground opacity-30" />
        <p className="text-sm text-muted-foreground font-body">No items in cart</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-xl overflow-hidden">
      <div className="p-3 border-b border-border flex items-center gap-2">
        <ShoppingBag className="w-4 h-4 text-primary" />
        <h3 className="font-display font-bold text-foreground text-sm">Current Cart</h3>
        <span className="ml-auto text-xs text-muted-foreground font-body">{items.length} item{items.length !== 1 ? "s" : ""}</span>
      </div>

      <div className="divide-y divide-border/50">
        {items.map((item) => (
          <div key={item.id} className="p-3 flex items-center gap-3">
            {item.image ? (
              <img src={item.image} alt={item.name} className="w-10 h-10 rounded-md object-cover shrink-0" />
            ) : (
              <span className="text-xl w-10 h-10 flex items-center justify-center shrink-0">{item.emoji}</span>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-body font-medium text-foreground text-sm truncate">{item.name}</p>
              <p className="text-xs text-primary font-body font-bold">₹{item.price * item.quantity}</p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-muted transition-colors"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-sm font-body font-bold text-foreground w-5 text-center">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-muted transition-colors"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
            <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-destructive shrink-0">
              <X className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      <div className="p-3 border-t border-border space-y-1 font-body text-sm">
        <div className="flex justify-between text-muted-foreground">
          <span>Subtotal</span><span>₹{subtotal}</span>
        </div>
        <div className="flex justify-between text-muted-foreground">
          <span>Tax (5%)</span><span>₹{tax}</span>
        </div>
        <div className="flex justify-between text-foreground font-bold text-base pt-1 border-t border-border/50">
          <span>Total</span><span>₹{total}</span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCart;
