import { X, Download, CheckCircle } from "lucide-react";
import { CartItem } from "@/data/menu";

export interface BillData {
  orderId: string;
  customerName: string;
  items: CartItem[];
  totalAmount: number;
  paymentStatus: "Paid" | "Pending";
  dateTime: string;
}

interface BillModalProps {
  bill: BillData;
  onClose: () => void;
}

const BillModal = ({ bill, onClose }: BillModalProps) => {
  const handleDownloadPDF = () => {
    // Build a printable HTML window for PDF download
    const html = `
      <html><head><title>Invoice ${bill.orderId}</title>
      <style>
        body { font-family: 'Segoe UI', sans-serif; padding: 40px; color: #2d1a0e; max-width: 600px; margin: auto; }
        h1 { text-align: center; font-size: 28px; margin-bottom: 4px; }
        .subtitle { text-align: center; color: #8b6f47; margin-bottom: 30px; }
        .meta { display: flex; justify-content: space-between; font-size: 13px; color: #666; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 20px; }
        th { text-align: left; padding: 8px 4px; border-bottom: 2px solid #c8a97e; font-size: 13px; color: #8b6f47; }
        td { padding: 8px 4px; border-bottom: 1px solid #eee; font-size: 14px; }
        .total { text-align: right; font-size: 20px; font-weight: bold; color: #8b6f47; margin-top: 10px; }
        .status { text-align: center; margin-top: 20px; padding: 8px; border-radius: 8px; font-weight: bold; }
        .paid { background: #e8f5e9; color: #2e7d32; }
        .pending { background: #fff3e0; color: #e65100; }
        .footer { text-align: center; margin-top: 30px; font-size: 12px; color: #aaa; }
      </style></head><body>
        <h1>☕ Brew & Bite</h1>
        <p class="subtitle">Invoice</p>
        <div class="meta">
          <span>Order: ${bill.orderId}</span>
          <span>${new Date(bill.dateTime).toLocaleString()}</span>
        </div>
        <div class="meta"><span>Customer: ${bill.customerName || "Walk-in"}</span></div>
        <table>
          <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th></tr></thead>
          <tbody>
            ${bill.items.map((i) => `<tr><td>${i.name}</td><td>${i.quantity}</td><td>₹${i.price}</td><td>₹${i.price * i.quantity}</td></tr>`).join("")}
          </tbody>
        </table>
        <p class="total">Total: ₹${bill.totalAmount}</p>
        <div class="status ${bill.paymentStatus === "Paid" ? "paid" : "pending"}">${bill.paymentStatus}</div>
        <p class="footer">Thank you for dining with us! 🙏</p>
      </body></html>
    `;
    const w = window.open("", "_blank");
    if (w) {
      w.document.write(html);
      w.document.close();
      setTimeout(() => w.print(), 400);
    }
  };

  return (
    <>
      <div className="fixed inset-0 z-50 bg-warm-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-card border border-border rounded-xl w-full max-w-md pointer-events-auto animate-fade-up shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between p-5 border-b border-border">
            <h2 className="font-display text-xl font-bold text-foreground">Invoice</h2>
            <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground font-body">Order ID</p>
                <p className="text-sm font-body font-bold text-primary">{bill.orderId}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted-foreground font-body">Date</p>
                <p className="text-sm font-body text-foreground">{new Date(bill.dateTime).toLocaleString()}</p>
              </div>
            </div>

            {bill.customerName && (
              <div>
                <p className="text-xs text-muted-foreground font-body">Customer</p>
                <p className="text-sm font-body text-foreground">{bill.customerName}</p>
              </div>
            )}

            {/* Items Table */}
            <div className="rounded-lg bg-secondary border border-border overflow-hidden">
              <table className="w-full text-sm font-body">
                <thead>
                  <tr className="text-xs text-muted-foreground border-b border-border">
                    <th className="text-left p-2.5">Item</th>
                    <th className="text-center p-2.5">Qty</th>
                    <th className="text-right p-2.5">Price</th>
                    <th className="text-right p-2.5">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {bill.items.map((item) => (
                    <tr key={item.id} className="border-b border-border/50 last:border-0">
                      <td className="p-2.5 text-foreground">{item.name}</td>
                      <td className="p-2.5 text-center text-muted-foreground">{item.quantity}</td>
                      <td className="p-2.5 text-right text-muted-foreground">₹{item.price}</td>
                      <td className="p-2.5 text-right text-foreground font-medium">₹{item.price * item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total */}
            <div className="flex items-center justify-between pt-2">
              <span className="font-body text-muted-foreground">Total Amount</span>
              <span className="font-display text-2xl font-bold text-primary">₹{bill.totalAmount}</span>
            </div>

            {/* Status */}
            <div className="flex items-center justify-center gap-2 py-2">
              <CheckCircle className={`w-4 h-4 ${bill.paymentStatus === "Paid" ? "text-green-400" : "text-accent"}`} />
              <span className={`font-body font-bold text-sm ${bill.paymentStatus === "Paid" ? "text-green-400" : "text-accent"}`}>
                {bill.paymentStatus}
              </span>
            </div>
          </div>

          {/* Footer */}
          <div className="p-5 border-t border-border flex gap-3">
            <button onClick={handleDownloadPDF} className="flex-1 btn-gold text-center flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Download PDF
            </button>
            <button onClick={onClose} className="flex-1 btn-coffee text-center">Close</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default BillModal;
