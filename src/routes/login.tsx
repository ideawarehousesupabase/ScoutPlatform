import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { Volleyball, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { login } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — Scout" }] }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      await login(email.trim(), password);
      toast.success("Welcome back!");
      navigate({ to: "/dashboard" });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return <AuthLayout><form onSubmit={handleSubmit} className="space-y-5">
    <div className="space-y-2">
      <Label htmlFor="email">Email</Label>
      <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="coach@team.com" />
    </div>
    <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
    </div>
    <Button type="submit" className="w-full gradient-accent text-white shadow-glow border-0" disabled={loading}>
      {loading ? <><Loader2 className="size-4 mr-2 animate-spin" />Signing in</> : "Sign in"}
    </Button>
    <p className="text-sm text-center text-muted-foreground">
      No account yet? <Link to="/signup" className="text-accent font-medium hover:underline">Create one</Link>
    </p>
  </form></AuthLayout>;
}

export function AuthLayout({ children, title = "Welcome back", subtitle = "Sign in to access your match analytics." }: { children: React.ReactNode; title?: string; subtitle?: string }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex gradient-court p-12 flex-col justify-between text-white">
        <div className="flex items-center gap-2">
          <div className="size-10 rounded-xl gradient-accent flex items-center justify-center shadow-glow">
            <Volleyball className="size-5" />
          </div>
          <div>
            <div className="font-display font-bold text-xl leading-none">Scout</div>
            <div className="text-xs text-white/60 uppercase tracking-wider">Volleyball AI</div>
          </div>
        </div>
        <div className="space-y-6">
          <h2 className="font-display text-4xl font-bold leading-tight">
            See every play. Coach every moment.
          </h2>
          <p className="text-white/70 text-lg">
            Scout turns raw match footage into tactical insight — so your next training session is your sharpest yet.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4">
            {[
              { v: "12+", l: "Metrics tracked" },
              { v: "<5min", l: "Analysis time" },
              { v: "AI", l: "Drill suggestions" },
            ].map((s) => (
              <div key={s.l} className="border-l-2 border-accent pl-3">
                <div className="font-display font-bold text-2xl">{s.v}</div>
                <div className="text-xs text-white/60">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs text-white/40">© 2026 Scout Analytics</div>
      </div>
      <div className="flex items-center justify-center p-6 lg:p-12 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="lg:hidden flex items-center gap-2">
            <div className="size-9 rounded-xl gradient-accent flex items-center justify-center">
              <Volleyball className="size-5 text-white" />
            </div>
            <div className="font-display font-bold text-lg">Scout</div>
          </div>
          <div>
            <h1 className="font-display text-3xl font-bold">{title}</h1>
            <p className="text-muted-foreground mt-2">{subtitle}</p>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}
