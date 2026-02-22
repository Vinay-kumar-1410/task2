import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { X, Minus, Plus, ShoppingBag, CheckCircle, CreditCard, Banknote } from "lucide-react";
import { toast } from "sonner";
import BillModal, { BillData } from "@/components/BillModal";
import { supabase } from "@/integrations/supabase/client";

declare global {
  interface Window {
    Razorpay: any;
  }
}

const generateOrderId = () => `ORD-${Date.now().toString(36).toUpperCase()}`;

const CartDrawer = () => {
  const { items, isCartOpen, setIsCartOpen, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [bill, setBill] = useState<BillData | null>(null);
  const [paying, setPaying] = useState(false);

  const subtotal = totalPrice;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;

  const saveOrder = async (paymentStatus: "Paid" | "Pending", paymentId?: string) => {
    const { data: orderData } = await supabase
      .from("orders")
      .insert({
        customer_name: "Walk-in",
        subtotal,
        tax,
        total,
        status: "Confirmed",
        payment_status: paymentStatus,
        order_type: "dine-in",
      })
      .select()
      .single();

    if (orderData) {
      await supabase.from("order_items").insert(
        items.map((item) => ({
          order_id: orderData.id,
          item_name: item.name,
          quantity: item.quantity,
          price: item.price,
          category: item.category,
        }))
      );
    }

    return orderData;
  };

  const finishOrder = (paymentStatus: "Paid" | "Pending") => {
    const newBill: BillData = {
      orderId: generateOrderId(),
      customerName: "Walk-in",
      items: [...items],
      totalAmount: total,
      paymentStatus,
      dateTime: new Date().toISOString(),
    };
    clearCart();
    setOrderPlaced(false);
    setIsCartOpen(false);
    setBill(newBill);
    setPaying(false);
    toast.success("Order placed successfully! 🎉", {
      description: `Your order of ₹${total} has been confirmed.`,
    });
  };

  const handlePayOnline = async () => {
    if (items.length === 0) return;
    setPaying(true);

    try {
      const { data, error } = await supabase.functions.invoke("create-razorpay-order", {
        body: { amount: total * 100, currency: "INR" },
      });

      if (error || !data?.order_id) {
        toast.error("Payment setup failed", { description: "Please try again or pay at counter." });
        setPaying(false);
        return;
      }

      const options = {
        key: data.key_id,
        amount: data.amount,
        currency: data.currency,
        name: "Brew & Bite",
        description: `Order - ${items.length} item(s)`,
        order_id: data.order_id,
        handler: async (response: any) => {
          setOrderPlaced(true);
          await saveOrder("Paid", response.razorpay_payment_id);
          setTimeout(() => finishOrder("Paid"), 1500);
        },
        modal: {
          ondismiss: () => setPaying(false),
        },
        prefill: {},
        theme: { color: "#b5651d" },
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", () => {
        toast.error("Payment failed", { description: "Please try again." });
        setPaying(false);
      });
      rzp.open();
    } catch {
      toast.error("Something went wrong");
      setPaying(false);
    }
  };

  const handlePayAtCounter = async () => {
    if (items.length === 0) return;
    setOrderPlaced(true);
    await saveOrder("Pending");
    setTimeout(() => finishOrder("Pending"), 1500);
  };

  if (!isCartOpen && !bill) return null;

  return (
    <>
      {bill && <BillModal bill={bill} onClose={() => setBill(null)} />}

      {isCartOpen && (
        <>
          <div className="fixed inset-0 z-50 bg-warm-black/60 backdrop-blur-sm" onClick={() => !orderPlaced && !paying && setIsCartOpen(false)} />
          <div className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-background border-l border-border flex flex-col animate-slide-in-right">
            {orderPlaced && (
              <div className="absolute inset-0 z-10 bg-background/95 flex flex-col items-center justify-center gap-4 animate-fade-up">
                <CheckCircle className="w-16 h-16 text-primary" />
                <h3 className="font-display text-2xl font-bold text-foreground">Order Placed!</h3>
                <p className="text-muted-foreground font-body text-center px-8">
                  Your order of <span className="text-primary font-bold">₹{total}</span> has been confirmed.
                </p>
              </div>
            )}

            <div className="flex items-center justify-between p-4 border-b border-border">
              <h2 className="font-display text-xl font-bold text-foreground flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-primary" /> Your Cart
              </h2>
              <button onClick={() => setIsCartOpen(false)} className="p-1 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-20 text-muted-foreground font-body">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 bg-card rounded-lg p-3 border border-border">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="w-10 h-10 rounded-md object-cover" />
                    ) : (
                      <span className="text-2xl w-10 h-10 flex items-center justify-center">{item.emoji}</span>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-body font-medium text-foreground text-sm truncate">{item.name}</p>
                      <p className="text-xs text-primary font-body font-bold">₹{item.price * item.quantity}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-muted">
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-sm font-body font-bold text-foreground w-5 text-center">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-muted">
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <button onClick={() => removeItem(item.id)} className="text-muted-foreground hover:text-destructive">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && !orderPlaced && (
              <div className="p-4 border-t border-border space-y-3">
                <div className="space-y-1 font-body text-sm">
                  <div className="flex justify-between text-muted-foreground">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-muted-foreground">
                    <span>Tax (5%)</span>
                    <span>₹{tax}</span>
                  </div>
                  <div className="flex justify-between text-foreground font-bold text-lg pt-1 border-t border-border/50">
                    <span>Total</span>
                    <span>₹{total}</span>
                  </div>
                </div>

                <button
                  onClick={handlePayOnline}
                  disabled={paying}
                  className="w-full btn-gold text-center flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <CreditCard className="w-4 h-4" />
                  {paying ? "Processing..." : `Pay Online — ₹${total}`}
                </button>
                <button
                  onClick={handlePayAtCounter}
                  disabled={paying}
                  className="w-full btn-coffee text-center flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Banknote className="w-4 h-4" />
                  Pay at Counter
                </button>
                <button onClick={clearCart} disabled={paying} className="w-full text-center text-sm text-muted-foreground hover:text-foreground font-body transition-colors disabled:opacity-50">
                  Clear Cart
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </>
  );
};

export default CartDrawer;
