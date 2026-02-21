import { useState } from "react";
import { Calendar, Clock, Users, Phone, Mail, User, CheckCircle, Search } from "lucide-react";
import { toast } from "sonner";

interface Booking {
  id: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  tableType: string;
  status: "Pending" | "Confirmed" | "Cancelled";
  createdAt: string;
}

const TABLE_TYPES = [
  { value: "2-seat", label: "2-Seat", icon: "👫" },
  { value: "4-seat", label: "4-Seat", icon: "👨‍👩‍👧‍👦" },
  { value: "family", label: "Family", icon: "🏠" },
];

const generateBookingId = () => `BB-${Date.now().toString(36).toUpperCase()}`;

const ReservationSection = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    time: "",
    guests: 2,
    tableType: "2-seat",
  });
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [lastBooking, setLastBooking] = useState<Booking | null>(null);

  // Status check
  const [searchQuery, setSearchQuery] = useState("");
  const [foundBooking, setFoundBooking] = useState<Booking | null>(null);
  const [searchError, setSearchError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.date || !form.time) {
      toast.error("Please fill in all fields");
      return;
    }
    setSubmitting(true);
    const booking: Booking = {
      id: generateBookingId(),
      ...form,
      status: "Pending",
      createdAt: new Date().toISOString(),
    };
    setTimeout(() => {
      setBookings((prev) => [...prev, booking]);
      setLastBooking(booking);
      setSubmitting(false);
      setForm({ name: "", email: "", phone: "", date: "", time: "", guests: 2, tableType: "2-seat" });
      toast.success(`Table reserved! Booking ID: ${booking.id}`);
    }, 1200);
  };

  const handleSearch = () => {
    setSearchError("");
    setFoundBooking(null);
    const q = searchQuery.trim();
    if (!q) return;
    const found = bookings.find((b) => b.phone === q || b.id === q.toUpperCase());
    if (found) {
      setFoundBooking(found);
    } else {
      setSearchError("No booking found. Check your phone number or booking ID.");
    }
  };

  const statusColor = (s: string) =>
    s === "Confirmed" ? "text-green-400" : s === "Cancelled" ? "text-destructive" : "text-accent";

  return (
    <section id="reservation" className="py-20 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-2">
          Reserve a <span className="gold-gradient">Table</span>
        </h2>
        <p className="text-center text-muted-foreground font-body mb-12">
          Book your perfect spot at Brew & Bite
        </p>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Reservation Form */}
          <div className="bg-card border border-border rounded-xl p-6 md:p-8">
            <h3 className="font-display text-xl font-bold text-foreground mb-6">Book Your Table</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input name="name" value={form.name} onChange={handleChange} placeholder="Full Name"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="Email"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input name="date" type="date" value={form.date} onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input name="time" type="time" value={form.time} onChange={handleChange}
                    className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary" />
                </div>
              </div>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <select name="guests" value={form.guests} onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary appearance-none">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((n) => (
                    <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>
                  ))}
                </select>
              </div>
              <div>
                <p className="text-sm text-muted-foreground font-body mb-2">Table Type</p>
                <div className="flex gap-3">
                  {TABLE_TYPES.map((t) => (
                    <button key={t.value} type="button"
                      onClick={() => setForm((p) => ({ ...p, tableType: t.value }))}
                      className={`flex-1 py-3 rounded-lg border text-sm font-body font-medium transition-all ${
                        form.tableType === t.value
                          ? "bg-primary text-primary-foreground border-primary"
                          : "bg-secondary border-border text-muted-foreground hover:border-primary"
                      }`}>
                      <span className="block text-lg">{t.icon}</span>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <button type="submit" disabled={submitting} className="w-full btn-gold text-center disabled:opacity-50">
                {submitting ? "Booking..." : "Reserve Table"}
              </button>
            </form>

            {/* Last booking confirmation */}
            {lastBooking && (
              <div className="mt-6 p-4 rounded-lg bg-primary/10 border border-primary/30 animate-fade-up">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-primary" />
                  <span className="font-display font-bold text-foreground">Booking Submitted!</span>
                </div>
                <p className="text-sm text-muted-foreground font-body">
                  Booking ID: <span className="text-primary font-bold">{lastBooking.id}</span>
                </p>
                <p className="text-sm text-muted-foreground font-body">
                  Status: <span className={`font-bold ${statusColor(lastBooking.status)}`}>{lastBooking.status}</span>
                </p>
                <p className="text-xs text-muted-foreground font-body mt-1">
                  Save your Booking ID to check status later.
                </p>
              </div>
            )}
          </div>

          {/* Check Booking Status */}
          <div className="bg-card border border-border rounded-xl p-6 md:p-8 flex flex-col">
            <h3 className="font-display text-xl font-bold text-foreground mb-4">Check Booking Status</h3>
            <p className="text-sm text-muted-foreground font-body mb-6">
              Enter your phone number or booking ID to check your reservation status.
            </p>
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                placeholder="Phone or Booking ID (e.g. BB-...)"
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
            </div>
            <button onClick={handleSearch} className="btn-coffee mb-6">Check Status</button>

            {searchError && (
              <p className="text-sm text-destructive font-body">{searchError}</p>
            )}

            {foundBooking && (
              <div className="p-4 rounded-lg bg-secondary border border-border animate-fade-up space-y-2">
                <p className="font-display font-bold text-foreground">{foundBooking.name}</p>
                <div className="grid grid-cols-2 gap-2 text-sm font-body text-muted-foreground">
                  <span>Booking ID</span>
                  <span className="text-primary font-bold">{foundBooking.id}</span>
                  <span>Date</span><span className="text-foreground">{foundBooking.date}</span>
                  <span>Time</span><span className="text-foreground">{foundBooking.time}</span>
                  <span>Guests</span><span className="text-foreground">{foundBooking.guests}</span>
                  <span>Table</span><span className="text-foreground capitalize">{foundBooking.tableType}</span>
                  <span>Status</span>
                  <span className={`font-bold ${statusColor(foundBooking.status)}`}>{foundBooking.status}</span>
                </div>
              </div>
            )}

            {/* Decorative */}
            <div className="mt-auto pt-8 text-center">
              <p className="text-6xl mb-2">🍽️</p>
              <p className="text-sm text-muted-foreground font-body italic">
                "A great meal starts with a great table."
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReservationSection;
