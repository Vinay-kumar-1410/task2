import { useState } from "react";
import { Cake, User, Phone, Calendar, Clock, MessageSquare } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const OCCASIONS = ["Birthday", "Anniversary", "Wedding", "Other"];
const FLAVORS = ["Chocolate", "Vanilla", "Red Velvet", "Black Forest", "Butterscotch", "Pineapple", "Strawberry", "Custom"];
const SIZES = ["0.5 kg", "1 kg", "1.5 kg", "2 kg", "3 kg", "5 kg"];

const CakeBookingSection = () => {
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    occasion: "Birthday",
    cake_flavor: "Chocolate",
    cake_size: "1 kg",
    booking_date: "",
    booking_time: "",
    message_on_cake: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.customer_name || !form.phone || !form.booking_date || !form.booking_time) {
      toast.error("Please fill all required fields");
      return;
    }
    setSubmitting(true);
    try {
      const { error } = await supabase.from("cake_bookings" as any).insert({
        customer_name: form.customer_name,
        phone: form.phone,
        occasion: form.occasion,
        cake_flavor: form.cake_flavor,
        cake_size: form.cake_size,
        booking_date: form.booking_date,
        booking_time: form.booking_time,
        message_on_cake: form.message_on_cake || null,
      } as any);
      if (error) throw error;
      toast.success("Cake booked successfully! 🎂");
      setForm({ customer_name: "", phone: "", occasion: "Birthday", cake_flavor: "Chocolate", cake_size: "1 kg", booking_date: "", booking_time: "", message_on_cake: "" });
    } catch (err: any) {
      toast.error(err.message || "Failed to book cake");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="cake-booking" className="py-20 px-4">
      <div className="container mx-auto max-w-2xl">
        <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground text-center mb-2">
          Book a <span className="gold-gradient">Cake</span>
        </h2>
        <p className="text-center text-muted-foreground font-body mb-10">
          Custom cakes for birthdays, weddings & celebrations
        </p>

        <div className="bg-card border border-border rounded-xl p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input name="customer_name" value={form.customer_name} onChange={handleChange} placeholder="Your Name *"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="Phone Number *"
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select name="occasion" value={form.occasion} onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary">
                {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
              <select name="cake_flavor" value={form.cake_flavor} onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary">
                {FLAVORS.map((f) => <option key={f} value={f}>{f}</option>)}
              </select>
              <select name="cake_size" value={form.cake_size} onChange={handleChange}
                className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary">
                {SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input name="booking_date" type="date" value={form.booking_date} onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div className="relative">
                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input name="booking_time" type="time" value={form.booking_time} onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>

            <div className="relative">
              <MessageSquare className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
              <textarea name="message_on_cake" value={form.message_on_cake} onChange={handleChange}
                placeholder="Message on cake (optional)"
                rows={2}
                className="w-full pl-10 pr-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none" />
            </div>

            <button type="submit" disabled={submitting} className="w-full btn-gold text-center disabled:opacity-50">
              {submitting ? "Booking..." : "🎂 Book Cake"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default CakeBookingSection;
