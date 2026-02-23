import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { X, CheckCircle, Copy } from "lucide-react";
import { toast } from "sonner";

const UPI_ID = "9381714327@paytm";
const PAYEE_NAME = "Brew & Bite";

interface UpiQrModalProps {
  amount: number;
  onPaymentDone: () => void;
  onClose: () => void;
}

const UpiQrModal = ({ amount, onPaymentDone, onClose }: UpiQrModalProps) => {
  const [confirmed, setConfirmed] = useState(false);

  const upiUrl = `upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${amount}&cu=INR`;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(UPI_ID);
    toast.success("UPI ID copied!");
  };

  const handleConfirm = () => {
    setConfirmed(true);
    setTimeout(() => onPaymentDone(), 1200);
  };

  return (
    <>
      <div className="fixed inset-0 z-[60] bg-warm-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
        <div className="bg-card border border-border rounded-xl w-full max-w-sm pointer-events-auto animate-fade-up shadow-2xl">
          {confirmed ? (
            <div className="flex flex-col items-center justify-center gap-4 py-16">
              <CheckCircle className="w-16 h-16 text-primary" />
              <h3 className="font-display text-xl font-bold text-foreground">Payment Confirmed!</h3>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between p-4 border-b border-border">
                <h2 className="font-display text-lg font-bold text-foreground">Pay via UPI</h2>
                <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 flex flex-col items-center gap-4">
                <div className="bg-white rounded-xl p-4">
                  <QRCodeSVG value={upiUrl} size={200} level="H" />
                </div>

                <p className="font-body text-sm text-muted-foreground text-center">
                  Scan with any UPI app to pay
                </p>

                <div className="flex items-center gap-2 bg-secondary rounded-lg px-3 py-2 w-full">
                  <span className="font-body text-sm text-foreground flex-1 truncate">{UPI_ID}</span>
                  <button onClick={handleCopyUpi} className="text-primary hover:text-accent">
                    <Copy className="w-4 h-4" />
                  </button>
                </div>

                <div className="text-center">
                  <p className="text-xs text-muted-foreground font-body">Amount</p>
                  <p className="font-display text-2xl font-bold text-primary">₹{amount}</p>
                </div>

                <button onClick={handleConfirm} className="w-full btn-gold text-center flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  I've Completed Payment
                </button>
                <button onClick={onClose} className="w-full text-center text-sm text-muted-foreground hover:text-foreground font-body transition-colors">
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
};

export default UpiQrModal;
