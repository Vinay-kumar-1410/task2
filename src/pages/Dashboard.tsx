import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/integrations/supabase/client";
import { UtensilsCrossed, Download, ArrowLeft, IndianRupee, Filter, X, Search } from "lucide-react";
import { Link } from "react-router-dom";
import DashboardCart from "@/components/DashboardCart";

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

type PaymentFilter = "All" | "Paid" | "Pending";
type DateFilter = "All" | "Today" | "This Week" | "This Month";

const Dashboard = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [paymentFilter, setPaymentFilter] = useState<PaymentFilter>("All");
  const [dateFilter, setDateFilter] = useState<DateFilter>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);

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

  const filteredOrders = useMemo(() => {
    let result = orders;

    // Payment filter
    if (paymentFilter !== "All") {
      result = result.filter((o) => o.payment_status === paymentFilter);
    }

    // Date filter
    const now = new Date();
    if (dateFilter === "Today") {
      const todayStr = now.toISOString().slice(0, 10);
      result = result.filter((o) => o.created_at.slice(0, 10) === todayStr);
    } else if (dateFilter === "This Week") {
      const weekAgo = new Date(now.getTime() - 7 * 86400000);
      result = result.filter((o) => new Date(o.created_at) >= weekAgo);
    } else if (dateFilter === "This Month") {
      result = result.filter(
        (o) => new Date(o.created_at).getMonth() === now.getMonth() && new Date(o.created_at).getFullYear() === now.getFullYear()
      );
    }

    // Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (o) =>
          o.customer_name.toLowerCase().includes(q) ||
          o.id.toLowerCase().includes(q) ||
          o.items.some((i) => i.item_name.toLowerCase().includes(q))
      );
    }

    return result;
  }, [orders, paymentFilter, dateFilter, searchQuery]);

  const totalRevenue = filteredOrders.reduce((s, o) => s + Number(o.total), 0);
  const activeFilters = (paymentFilter !== "All" ? 1 : 0) + (dateFilter !== "All" ? 1 : 0) + (searchQuery ? 1 : 0);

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

  const clearFilters = () => {
    setPaymentFilter("All");
    setDateFilter("All");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-border bg-card/95 backdrop-blur-md">
        <div className="px-4 py-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors shrink-0">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-display text-lg sm:text-2xl font-bold truncate">
              <span className="gold-gradient">Brew</span> & Bite
            </h1>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 text-xs sm:text-sm font-body bg-secondary rounded-lg px-2 py-1.5">
              <IndianRupee className="w-3.5 h-3.5 text-primary" />
              <span className="font-bold text-primary">₹{totalRevenue}</span>
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`relative p-2 rounded-lg transition-colors ${showFilters ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"}`}
            >
              <Filter className="w-4 h-4" />
              {activeFilters > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-accent text-accent-foreground text-[10px] font-bold flex items-center justify-center">
                  {activeFilters}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="px-4 pb-3 space-y-3 border-t border-border pt-3 animate-fade-up">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by name, order ID, or item..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-secondary border border-border rounded-lg pl-9 pr-4 py-2 text-sm font-body text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Payment Status */}
            <div>
              <p className="text-xs text-muted-foreground font-body mb-1.5">Payment</p>
              <div className="flex gap-2 flex-wrap">
                {(["All", "Paid", "Pending"] as PaymentFilter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setPaymentFilter(f)}
                    className={`px-3 py-1 rounded-full text-xs font-body font-medium transition-all border ${
                      paymentFilter === f
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Date Filter */}
            <div>
              <p className="text-xs text-muted-foreground font-body mb-1.5">Period</p>
              <div className="flex gap-2 flex-wrap">
                {(["All", "Today", "This Week", "This Month"] as DateFilter[]).map((f) => (
                  <button
                    key={f}
                    onClick={() => setDateFilter(f)}
                    className={`px-3 py-1 rounded-full text-xs font-body font-medium transition-all border ${
                      dateFilter === f
                        ? "bg-primary text-primary-foreground border-primary"
                        : "border-border text-muted-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {activeFilters > 0 && (
              <button onClick={clearFilters} className="text-xs text-accent font-body font-medium hover:underline">
                Clear all filters
              </button>
            )}
          </div>
        )}
      </header>

      {/* Cart + Bills */}
      <div className="px-4 py-4 pb-20 space-y-4 max-w-2xl mx-auto">
        <DashboardCart />
        {/* Results count */}
        <p className="text-xs text-muted-foreground font-body">
          {filteredOrders.length} bill{filteredOrders.length !== 1 ? "s" : ""}
        </p>

        {loading ? (
          <div className="text-center py-20 text-muted-foreground font-body">Loading...</div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-20 text-muted-foreground font-body">
            <UtensilsCrossed className="w-12 h-12 mx-auto mb-3 opacity-30" />
            <p>{orders.length === 0 ? "No bills yet. Place an order to see your bills here." : "No bills match your filters."}</p>
            {activeFilters > 0 && (
              <button onClick={clearFilters} className="mt-3 text-sm text-primary font-body font-medium hover:underline">
                Clear filters
              </button>
            )}
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order.id} className="bg-card border border-border rounded-xl overflow-hidden">
              {/* Order Header */}
              <div className="p-3 flex items-center justify-between gap-2 border-b border-border">
                <div className="min-w-0">
                  <p className="font-body font-bold text-foreground text-sm truncate">{order.customer_name}</p>
                  <p className="text-[11px] text-muted-foreground font-body">
                    {order.id.slice(0, 8).toUpperCase()} · {new Date(order.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusBadge(order.payment_status)}`}>
                    {order.payment_status}
                  </span>
                  <button onClick={() => handlePrintBill(order)} className="p-1.5 text-muted-foreground hover:text-primary transition-colors" title="Download Bill">
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Items - compact on mobile */}
              <div className="p-3">
                <div className="space-y-1.5">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between text-sm font-body">
                      <span className="text-foreground truncate mr-2">
                        {item.item_name} <span className="text-muted-foreground">×{item.quantity}</span>
                      </span>
                      <span className="text-foreground font-medium shrink-0">₹{item.price * item.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-2.5 pt-2.5 border-t border-border/50">
                  <span className="text-xs text-muted-foreground font-body">
                    Tax: ₹{order.tax}
                  </span>
                  <span className="font-bold text-primary font-body">₹{order.total}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
