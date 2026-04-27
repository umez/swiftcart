import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import { Loader2, ShieldCheck, Zap } from "lucide-react";
import { useEffect } from "react";
import { useAuth } from "../hooks/use-auth";

const perks = [
  { emoji: "⚡", text: "10-minute delivery" },
  { emoji: "🛡️", text: "Secure decentralised login" },
  { emoji: "🎁", text: "Exclusive member deals" },
];

export default function Login() {
  const { isAuthenticated, isLoggingIn, login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/" });
    }
  }, [isAuthenticated, navigate]);

  return (
    <div
      data-ocid="login.page"
      className="min-h-screen bg-background flex flex-col items-center justify-center px-6"
    >
      {/* Logo */}
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-black tracking-tight text-foreground font-display">
          Swift<span className="text-accent">Cart</span>
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Groceries at the speed of light
        </p>
      </div>

      {/* Card */}
      <div className="w-full max-w-sm bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-1">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <h2 className="text-lg font-bold text-foreground">Sign in</h2>
        </div>
        <p className="text-sm text-muted-foreground mb-6">
          Use Internet Identity — no passwords, no tracking.
        </p>

        {/* Perks */}
        <ul className="space-y-2 mb-6">
          {perks.map((p) => (
            <li
              key={p.text}
              className="flex items-center gap-2 text-sm text-foreground"
            >
              <span className="text-base">{p.emoji}</span>
              {p.text}
            </li>
          ))}
        </ul>

        <Button
          data-ocid="login.submit_button"
          className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-[15px] gap-2"
          onClick={login}
          disabled={isLoggingIn}
        >
          {isLoggingIn ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              Connecting…
            </>
          ) : (
            <>
              <Zap className="w-4 h-4" />
              Continue with Internet Identity
            </>
          )}
        </Button>

        <p className="text-[11px] text-muted-foreground text-center mt-4">
          By continuing you agree to our Terms of Service.
        </p>
      </div>
    </div>
  );
}
