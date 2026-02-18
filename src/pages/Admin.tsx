import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { LogOut, BarChart3, Cake, CalendarDays, Receipt, Coffee } from "lucide-react";
import { toast } from "sonner";

type Tab = "dashboard" | "bookings" | "reservations" | "bills";

const Admin = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>("dashboard");
  const [loading, setLoading] = useState(true);
  const [cakeBookings, setCakeBookings] = useState<any[]>([]);
  const [reservations, setReservations] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [orderItems, setOrderItems] = useState<any[]>([]);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { navigate("/auth"); return; }
    const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
    if (!isAdmin) { toast.error("Not authorized"); navigate("/"); return; }
    await fetchData();
    setLoading(false);
  };

  const fetchData = async () => {
    const [cb, res, ord, oi] = await Promise.all([
      supabase.from("cake_bookings" as any).select("*").order("created_at", { ascending: false }),
      supabase.from("table_reservations" as any).select("*").order("created_at", { ascending: false }),
      supabase.from("orders" as any).select("*").order("created_at", { ascending: false }),
      supabase.from("order_items" as any).select("*"),
    ]);
    setCakeBookings(cb.data || []);
    setReservations(res.data || []);
    setOrders(ord.data || []);
    setOrderItems(oi.data || []);
  };

  const updateStatus = async (table: string, id: string, status: string) => {
    const { error } = await supabase.from(table as any).update({ status }).eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Status updated");
    fetchData();
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  if (loading) return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <Coffee className="w-8 h-8 text-primary animate-spin" />
    </div>
  );

  const todayStr = new Date().toISOString().split("T")[0];
  const todayOrders = orders.filter((o) => o.created_at?.startsWith(todayStr));
  const totalRevenue = orders.reduce((s, o) => s + Number(o.total || 0), 0);

  const tabs: { id: Tab; label: string; icon: any }[] = [
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "bookings", label: "Cake Bookings", icon: Cake },
    { id: "reservations", label: "Reservations", icon: CalendarDays },
    { id: "bills", label: "Bills", icon: Receipt },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border px-4 py-3 flex items-center justify-between">
        <h1 className="font-display text-xl font-bold text-foreground">
          <span className="gold-gradient">Admin</span> Dashboard
        </h1>
        <button onClick={handleLogout} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground font-body">
          <LogOut className="w-4 h-4" /> Logout
        </button>
      </header>

      {/* Tabs */}
      <div className="border-b border-border bg-card/50">
        <div className="container mx-auto flex overflow-x-auto">
          {tabs.map((t) => (
            <button key={t.id} onClick={() => setTab(t.id)}
              className={`flex items-center gap-2 px-5 py-3 text-sm font-body font-medium border-b-2 transition-colors whitespace-nowrap ${
                tab === t.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
              }`}>
              <t.icon className="w-4 h-4" /> {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto p-4 md:p-6">
        {/* Dashboard */}
        {tab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Bookings", value: cakeBookings.length, color: "text-primary" },
                { label: "Today's Orders", value: todayOrders.length, color: "text-accent" },
                { label: "Reserved Tables", value: reservations.filter((r) => r.status === "Pending" || r.status === "Confirmed").length, color: "text-primary" },
                { label: "Total Revenue", value: `₹${totalRevenue}`, color: "text-accent" },
              ].map((s) => (
                <div key={s.label} className="bg-card border border-border rounded-xl p-4">
                  <p className="text-xs text-muted-foreground font-body">{s.label}</p>
                  <p className={`text-2xl font-display font-bold ${s.color} mt-1`}>{s.value}</p>
                </div>
              ))}
            </div>

            <div className="bg-card border border-border rounded-xl p-4">
              <h3 className="font-display font-bold text-foreground mb-3">Recent Orders</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm font-body">
                  <thead>
                    <tr className="text-muted-foreground border-b border-border">
                      <th className="text-left py-2 px-2">ID</th>
                      <th className="text-left py-2 px-2">Customer</th>
                      <th className="text-left py-2 px-2">Total</th>
                      <th className="text-left py-2 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.slice(0, 5).map((o) => (
                      <tr key={o.id} className="border-b border-border/50">
                        <td className="py-2 px-2 text-primary">{o.id.slice(0, 8)}</td>
                        <td className="py-2 px-2 text-foreground">{o.customer_name}</td>
                        <td className="py-2 px-2 text-foreground">₹{o.total}</td>
                        <td className="py-2 px-2">
                          <span className={`text-xs px-2 py-1 rounded-full ${
                            o.payment_status === "Paid" ? "bg-green-900/30 text-green-400" : "bg-yellow-900/30 text-yellow-400"
                          }`}>{o.payment_status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Cake Bookings */}
        {tab === "bookings" && (
          <div className="bg-card border border-border rounded-xl p-4 overflow-x-auto">
            <h3 className="font-display font-bold text-foreground mb-4">All Cake Bookings</h3>
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="text-muted-foreground border-b border-border">
                  <th className="text-left py-2 px-2">ID</th>
                  <th className="text-left py-2 px-2">Customer</th>
                  <th className="text-left py-2 px-2">Occasion</th>
                  <th className="text-left py-2 px-2">Flavor/Size</th>
                  <th className="text-left py-2 px-2">Date</th>
                  <th className="text-left py-2 px-2">Status</th>
                  <th className="text-left py-2 px-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {cakeBookings.map((b) => (
                  <tr key={b.id} className="border-b border-border/50">
                    <td className="py-2 px-2 text-primary">{b.id.slice(0, 8)}</td>
                    <td className="py-2 px-2 text-foreground">{b.customer_name}</td>
                    <td className="py-2 px-2 text-foreground">{b.occasion}</td>
                    <td className="py-2 px-2 text-foreground">{b.cake_flavor} / {b.cake_size}</td>
                    <td className="py-2 px-2 text-foreground">{b.booking_date}</td>
                    <td className="py-2 px-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        b.status === "Confirmed" ? "bg-green-900/30 text-green-400" :
                        b.status === "Delivered" ? "bg-blue-900/30 text-blue-400" :
                        "bg-yellow-900/30 text-yellow-400"
                      }`}>{b.status}</span>
                    </td>
                    <td className="py-2 px-2">
                      <select value={b.status} onChange={(e) => updateStatus("cake_bookings", b.id, e.target.value)}
                        className="text-xs bg-secondary border border-border rounded px-2 py-1 text-foreground">
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Delivered</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {cakeBookings.length === 0 && (
                  <tr><td colSpan={7} className="py-8 text-center text-muted-foreground">No bookings yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Reservations */}
        {tab === "reservations" && (
          <div className="bg-card border border-border rounded-xl p-4 overflow-x-auto">
            <h3 className="font-display font-bold text-foreground mb-4">Table Reservations</h3>
            <table className="w-full text-sm font-body">
              <thead>
                <tr className="text-muted-foreground border-b border-border">
                  <th className="text-left py-2 px-2">Customer</th>
                  <th className="text-left py-2 px-2">Phone</th>
                  <th className="text-left py-2 px-2">Date/Time</th>
                  <th className="text-left py-2 px-2">Guests</th>
                  <th className="text-left py-2 px-2">Table</th>
                  <th className="text-left py-2 px-2">Status</th>
                  <th className="text-left py-2 px-2">Actions</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map((r) => (
                  <tr key={r.id} className="border-b border-border/50">
                    <td className="py-2 px-2 text-foreground">{r.customer_name}</td>
                    <td className="py-2 px-2 text-foreground">{r.phone}</td>
                    <td className="py-2 px-2 text-foreground">{r.reservation_date} {r.reservation_time}</td>
                    <td className="py-2 px-2 text-foreground">{r.num_guests}</td>
                    <td className="py-2 px-2 text-foreground capitalize">{r.table_type}</td>
                    <td className="py-2 px-2">
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        r.status === "Confirmed" ? "bg-green-900/30 text-green-400" : "bg-yellow-900/30 text-yellow-400"
                      }`}>{r.status}</span>
                    </td>
                    <td className="py-2 px-2">
                      <select value={r.status} onChange={(e) => updateStatus("table_reservations", r.id, e.target.value)}
                        className="text-xs bg-secondary border border-border rounded px-2 py-1 text-foreground">
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
                {reservations.length === 0 && (
                  <tr><td colSpan={7} className="py-8 text-center text-muted-foreground">No reservations yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* Bills */}
        {tab === "bills" && (
          <div className="space-y-4">
            <h3 className="font-display font-bold text-foreground">All Bills / Orders</h3>
            {orders.length === 0 && <p className="text-muted-foreground font-body">No orders yet</p>}
            {orders.map((order) => {
              const items = orderItems.filter((oi) => oi.order_id === order.id);
              return (
                <div key={order.id} className="bg-card border border-border rounded-xl p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground font-body">Order #{order.id.slice(0, 8)}</p>
                      <p className="font-display font-bold text-foreground">{order.customer_name}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground font-body">{new Date(order.created_at).toLocaleString()}</p>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        order.payment_status === "Paid" ? "bg-green-900/30 text-green-400" : "bg-yellow-900/30 text-yellow-400"
                      }`}>{order.payment_status}</span>
                    </div>
                  </div>
                  <table className="w-full text-sm font-body mb-3">
                    <thead>
                      <tr className="text-muted-foreground border-b border-border">
                        <th className="text-left py-1">Item</th>
                        <th className="text-center py-1">Qty</th>
                        <th className="text-right py-1">Price</th>
                        <th className="text-right py-1">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {items.map((item) => (
                        <tr key={item.id} className="border-b border-border/30">
                          <td className="py-1 text-foreground">{item.item_name}</td>
                          <td className="py-1 text-center text-foreground">{item.quantity}</td>
                          <td className="py-1 text-right text-foreground">₹{item.price}</td>
                          <td className="py-1 text-right text-foreground">₹{item.quantity * item.price}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <div className="flex justify-between text-sm font-body border-t border-border pt-2">
                    <span className="text-muted-foreground">Subtotal: ₹{order.subtotal}</span>
                    <span className="text-muted-foreground">Tax: ₹{order.tax}</span>
                    <span className="font-bold text-primary">Total: ₹{order.total}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
