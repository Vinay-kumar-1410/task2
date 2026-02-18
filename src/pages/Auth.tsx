import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { Coffee, Shield } from "lucide-react";

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        // Check if admin
        const { data: { user } } = await supabase.auth.getUser();
        if (user) {
          const { data: roles } = await supabase.rpc("has_role", { _user_id: user.id, _role: "admin" });
          if (roles) {
            navigate("/admin");
          } else {
            toast.error("Access denied. Admin privileges required.");
            await supabase.auth.signOut();
          }
        }
      } else {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        toast.success("Account created! Please check your email to verify.");
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Coffee className="w-12 h-12 text-primary mx-auto mb-3" />
          <h1 className="font-display text-3xl font-bold text-foreground">
            <span className="gold-gradient">Brew</span> & Bite
          </h1>
          <p className="text-muted-foreground font-body mt-1">Admin Portal</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-display text-xl font-bold text-foreground mb-6">
            {isLogin ? "Sign In" : "Create Account"}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              required
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              required
              minLength={6}
              className="w-full px-4 py-3 rounded-lg bg-secondary border border-border text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button type="submit" disabled={loading} className="w-full btn-gold text-center disabled:opacity-50">
              {loading ? "Please wait..." : isLogin ? "Sign In" : "Sign Up"}
            </button>
          </form>
          <p className="text-center text-sm text-muted-foreground font-body mt-4">
            {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button onClick={() => setIsLogin(!isLogin)} className="text-primary hover:underline">
              {isLogin ? "Sign Up" : "Sign In"}
            </button>
          </p>
          {isLogin && (
            <p className="text-center text-xs text-muted-foreground font-body mt-2">
              First time? Sign up, verify email, then sign in and click below to become admin.
            </p>
          )}
        </div>

        {isLogin && (
          <button
            onClick={async () => {
              const { data: { session } } = await supabase.auth.getSession();
              if (!session) { toast.error("Please sign in first"); return; }
              const { data, error } = await supabase.functions.invoke("setup-admin");
              if (error) { toast.error("Setup failed"); return; }
              if (data?.success) { toast.success("Admin role assigned! Redirecting..."); setTimeout(() => navigate("/admin"), 1000); }
              else { toast.error(data?.error || "Failed"); }
            }}
            className="w-full mt-3 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-border text-sm text-muted-foreground hover:text-primary hover:border-primary font-body transition-colors"
          >
            <Shield className="w-4 h-4" /> Setup First Admin
          </button>
        )}

        <p className="text-center mt-6">
          <button onClick={() => navigate("/")} className="text-sm text-muted-foreground hover:text-primary font-body">
            ← Back to Website
          </button>
        </p>
      </div>
    </div>
  );
};

export default Auth;
