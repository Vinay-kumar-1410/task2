import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { UtensilsCrossed, Download, ArrowLeft, IndianRupee } from "lucide-react";
import { Link } from "react-router-dom";

interface Order {
  id: string;
  customer_name: string;
  subtotal: number;
  tax: number;
  total: number;
  status: string;
  payment_status: string;
  order_type: string;
  created_at: string;
  items: OrderItem[];
}

interface OrderItem {
  id: string;
  item_name: string;
  quantity: number;
  price: number;
  category: string | null;
}

const Dashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(true);
      const [ordersRes, itemsRes] = await Promise.all([
        supabase.from("orders").select("*").order("created_at", { ascending: false }),
        supabase.from("order_items").select("*"),
      ]);

      const itemsByOrder: Record<string, OrderItem[]> = {};
      (itemsRes.data || []).forEach((item: any) => {
        if (!itemsByOrder[item.order_id]) itemsByOrder[item.order_id] = [];
        itemsByOrder[item.order_id].push(item);
      });

      setOrders(
        (ordersRes.data || []).map((o: any) => ({ ...o, items: itemsByOrder[o.id] || [] }))
      );
      setLoading(false);
    };
    fetchOrders();
  }, []);

  const totalRevenue = orders.reduce((s, o) => s + Number(o.total), 0);

  const statusBadge = (s: string) => {
    const map: Record<string, string> = {
      Pending: "bg-accent/20 text-accent",
      Confirmed: "bg-green-500/20 text-green-400",
      Delivered: "bg-primary/20 text-primary",
      Cancelled: "bg-destructive/20 text-destructive",
      Paid: "bg-green-500/20 text-green-400",
    };
    return map[s] || "bg-muted text-muted-foreground";
  };

  const handlePrintBill = (order: Order) => {
    const html = `
      <html><head><title>Invoice ${order.id.slice(0, 8)}</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; padding: 40px; color: #2d1a0e; max-width: 600px; margin: auto; }
        h1 { text-align: center; font-size: 28px; margin-bottom: 4px; }
        .subtitle { text-align: center; color: #8b6f47; margin-bottom: 30px; }
        .meta { display: flex; justify-content: space-between; font-size: 13px; color: #666; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th { text-align: left; padding: 8px 4px; border-bottom: 2px solid #c8a97e; font-size: 13px; color: #8b6f47; }
        td { padding: 8px 4px; border-bottom: 1px solid #eee; font-size: 14px; }
        .total { text-align: right; font-size: 20px; font-weight: bold; color: #8b6f47; margin-top: 10px; }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #aaa; }
      </style></head><body>
        <h1>☕ Brew & Bite</h1>
        <p class="subtitle">Invoice</p>
        <div class="meta">
          <span>Order: ${order.id.slice(0, 8).toUpperCase()}</span>
          <span>${new Date(order.created_at).toLocaleString()}</span>
        </div>
        <div class="meta"><span>Customer: ${order.customer_name}</span></div>
        <table>
          <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th></tr></thead>
          <tbody>
            ${order.items.map((i) => `<tr><td>${i.item_name}</td><td>${i.quantity}</td><td>₹${i.price}</td><td>₹${i.price * i.quantity}</td></tr>`).join("")}
          </tbody>
        </table>
        <p class="total">Subtotal: ₹${order.subtotal} | Tax: ₹${order.tax} | Total: ₹${order.total}</p>
        <p class="footer">Thank you for dining with us! 🙏</p>
      </body></html>`;
    const w = window.open("", "_blank");
    if (w) { w.document.write(html); w.document.close(); setTimeout(() => w.print(), 400); }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-display text-2xl font-bold">
              <span className="gold-gradient">Brew</span> & Bite — Bills
            </h1>
          </div>
          <div className="flex items-center gap-2 text-sm font-body">
            <IndianRupee className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground">Total Revenue:</span>
            <span className="font-bold text-primary">₹{totalRevenue}</span>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {loading ? (
          <div className="text-center py-20 text-muted-foreground font-body">Loading...</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground font-body">
            <UtensilsCrossed className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>No bills yet. Place an order to see your bills here.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="bg-card border border-border rounded-xl overflow-hidden">
                <div className="p-4 flex flex-wrap items-center justify-between gap-2 border-b border-border">
                  <div>
                    <p className="font-body font-bold text-foreground text-sm">{order.customer_name}</p>
                    <p className="text-xs text-muted-foreground font-body">
                      {order.id.slice(0, 8).toUpperCase()} · {new Date(order.created_at).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusBadge(order.payment_status)}`}>
                      {order.payment_status}
                    </span>
                    <button onClick={() => handlePrintBill(order)} className="p-2 text-muted-foreground hover:text-primary transition-colors" title="Download Bill">
                      <Download className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <div className="p-4">
                  <table className="w-full text-sm font-body">
                    <thead>
                      <tr className="text-xs text-muted-foreground">
                        <th className="text-left pb-2">Item</th>
                        <th className="text-center pb-2">Qty</th>
                        <th className="text-right pb-2">Price</th>
                        <th className="text-right pb-2">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {order.items.map((item) => (
                        <tr key={item.id} className="border-t border-border/30">
                          <td className="py-1.5 text-foreground">{item.item_name}</td>
                          <td className="py-1.5 text-center text-muted-foreground">{item.quantity}</td>
                          <td className="py-1.5 text-right text-muted-foreground">₹{item.price}</td>
                          <td className="py-1.5 text-right text-foreground font-medium">₹{item.price * item.quantity}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="flex justify-end gap-4 mt-3 pt-3 border-t border-border text-sm font-body">
                    <span className="text-muted-foreground">Subtotal: ₹{order.subtotal}</span>
                    <span className="text-muted-foreground">Tax: ₹{order.tax}</span>
                    <span className="font-bold text-primary">Total: ₹{order.total}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
