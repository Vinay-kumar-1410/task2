import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Cake, UtensilsCrossed, CalendarDays, IndianRupee, Package, Clock, Download, ArrowLeft } from "lucide-react";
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

interface CakeBooking {
  id: string;
  customer_name: string;
  phone: string;
  occasion: string;
  cake_flavor: string;
  cake_size: string;
  message_on_cake: string | null;
  booking_date: string;
  booking_time: string;
  status: string;
  created_at: string;
}

interface TableReservation {
  id: string;
  customer_name: string;
  phone: string;
  email: string | null;
  reservation_date: string;
  reservation_time: string;
  num_guests: number;
  table_type: string;
  status: string;
  created_at: string;
}

type Tab = "overview" | "orders" | "cakes" | "tables";

const Dashboard = () => {
  const [tab, setTab] = useState<Tab>("overview");
  const [orders, setOrders] = useState<Order[]>([]);
  const [cakes, setCakes] = useState<CakeBooking[]>([]);
  const [tables, setTables] = useState<TableReservation[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      const [ordersRes, itemsRes, cakesRes, tablesRes] = await Promise.all([
        supabase.from("orders").select("*").order("created_at", { ascending: false }),
        supabase.from("order_items").select("*"),
        supabase.from("cake_bookings").select("*").order("created_at", { ascending: false }),
        supabase.from("table_reservations").select("*").order("created_at", { ascending: false }),
      ]);

      const itemsByOrder: Record<string, OrderItem[]> = {};
      (itemsRes.data || []).forEach((item: any) => {
        if (!itemsByOrder[item.order_id]) itemsByOrder[item.order_id] = [];
        itemsByOrder[item.order_id].push(item);
      });

      setOrders(
        (ordersRes.data || []).map((o: any) => ({ ...o, items: itemsByOrder[o.id] || [] }))
      );
      setCakes(cakesRes.data || []);
      setTables(tablesRes.data || []);
      setLoading(false);
    };
    fetchAll();
  }, []);

  const totalRevenue = orders.reduce((s, o) => s + Number(o.total), 0);
  const todayStr = new Date().toISOString().slice(0, 10);
  const todayOrders = orders.filter((o) => o.created_at.slice(0, 10) === todayStr).length;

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

  const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Overview", icon: <Package className="w-4 h-4" /> },
    { key: "orders", label: "Food Orders", icon: <UtensilsCrossed className="w-4 h-4" /> },
    { key: "cakes", label: "Cake Bookings", icon: <Cake className="w-4 h-4" /> },
    { key: "tables", label: "Table Reservations", icon: <CalendarDays className="w-4 h-4" /> },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <h1 className="font-display text-2xl font-bold">
              <span className="gold-gradient">Brew</span> & Bite Dashboard
            </h1>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-body font-medium transition-all whitespace-nowrap ${
                tab === t.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-20 text-muted-foreground font-body">Loading...</div>
        ) : (
          <>
            {/* Overview */}
            {tab === "overview" && (
              <div className="space-y-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: "Total Orders", value: orders.length, icon: <UtensilsCrossed className="w-5 h-5" />, color: "text-primary" },
                    { label: "Today's Orders", value: todayOrders, icon: <Clock className="w-5 h-5" />, color: "text-accent" },
                    { label: "Table Reservations", value: tables.length, icon: <CalendarDays className="w-5 h-5" />, color: "text-green-400" },
                    { label: "Total Revenue", value: `₹${totalRevenue}`, icon: <IndianRupee className="w-5 h-5" />, color: "text-primary" },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-card border border-border rounded-xl p-4">
                      <div className={`mb-2 ${stat.color}`}>{stat.icon}</div>
                      <p className="text-2xl font-display font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground font-body">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-card border border-border rounded-xl p-5">
                    <h3 className="font-display font-bold text-foreground mb-3 flex items-center gap-2">
                      <Cake className="w-4 h-4 text-primary" /> Cake Bookings ({cakes.length})
                    </h3>
                    {cakes.length === 0 ? (
                      <p className="text-sm text-muted-foreground font-body">No cake bookings yet.</p>
                    ) : (
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {cakes.slice(0, 5).map((c) => (
                          <div key={c.id} className="flex items-center justify-between text-sm font-body bg-secondary/50 rounded-lg p-3">
                            <div>
                              <p className="font-medium text-foreground">{c.customer_name}</p>
                              <p className="text-xs text-muted-foreground">{c.occasion} · {c.cake_flavor} · {c.booking_date}</p>
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusBadge(c.status)}`}>{c.status}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="bg-card border border-border rounded-xl p-5">
                    <h3 className="font-display font-bold text-foreground mb-3 flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-green-400" /> Table Reservations ({tables.length})
                    </h3>
                    {tables.length === 0 ? (
                      <p className="text-sm text-muted-foreground font-body">No reservations yet.</p>
                    ) : (
                      <div className="space-y-2 max-h-60 overflow-y-auto">
                        {tables.slice(0, 5).map((t) => (
                          <div key={t.id} className="flex items-center justify-between text-sm font-body bg-secondary/50 rounded-lg p-3">
                            <div>
                              <p className="font-medium text-foreground">{t.customer_name}</p>
                              <p className="text-xs text-muted-foreground">{t.reservation_date} · {t.reservation_time} · {t.num_guests} guests</p>
                            </div>
                            <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusBadge(t.status)}`}>{t.status}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Food Orders & Bills */}
            {tab === "orders" && (
              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground font-body">
                    <UtensilsCrossed className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No food orders yet.</p>
                  </div>
                ) : (
                  orders.map((order) => (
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
                  ))
                )}
              </div>
            )}

            {/* Cake Bookings */}
            {tab === "cakes" && (
              <div className="space-y-3">
                {cakes.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground font-body">
                    <Cake className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No cake bookings yet.</p>
                  </div>
                ) : (
                  cakes.map((c) => (
                    <div key={c.id} className="bg-card border border-border rounded-xl p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                        <div>
                          <p className="font-body font-bold text-foreground">{c.customer_name}</p>
                          <p className="text-xs text-muted-foreground font-body">{c.phone} · {c.id.slice(0, 8).toUpperCase()}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusBadge(c.status)}`}>{c.status}</span>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-sm font-body">
                        <div><p className="text-xs text-muted-foreground">Occasion</p><p className="text-foreground">{c.occasion}</p></div>
                        <div><p className="text-xs text-muted-foreground">Flavor & Size</p><p className="text-foreground">{c.cake_flavor} · {c.cake_size}</p></div>
                        <div><p className="text-xs text-muted-foreground">Date & Time</p><p className="text-foreground">{c.booking_date} · {c.booking_time}</p></div>
                        {c.message_on_cake && (
                          <div><p className="text-xs text-muted-foreground">Message</p><p className="text-foreground italic">"{c.message_on_cake}"</p></div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Table Reservations */}
            {tab === "tables" && (
              <div className="space-y-3">
                {tables.length === 0 ? (
                  <div className="text-center py-16 text-muted-foreground font-body">
                    <CalendarDays className="w-12 h-12 mx-auto mb-3 opacity-30" />
                    <p>No table reservations yet.</p>
                  </div>
                ) : (
                  tables.map((t) => (
                    <div key={t.id} className="bg-card border border-border rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <p className="font-body font-bold text-foreground">{t.customer_name}</p>
                        <p className="text-xs text-muted-foreground font-body">{t.phone} · {t.email || "No email"}</p>
                      </div>
                      <div className="text-sm font-body text-muted-foreground text-right">
                        <p className="text-foreground font-medium">{t.reservation_date} · {t.reservation_time}</p>
                        <p>{t.num_guests} guests · {t.table_type}</p>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${statusBadge(t.status)}`}>{t.status}</span>
                    </div>
                  ))
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
