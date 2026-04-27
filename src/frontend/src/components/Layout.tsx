import { Button } from "@/components/ui/button";
import { Link, useRouterState } from "@tanstack/react-router";
import { LogIn, ShieldCheck } from "lucide-react";
import { useAuth } from "../hooks/use-auth";
import { useIsAdmin } from "../hooks/use-backend";
import { BottomNav } from "./BottomNav";

interface LayoutProps {
  children: React.ReactNode;
  /** Hide bottom nav (e.g. on admin pages or full-screen modals) */
  hideNav?: boolean;
}

export function Layout({ children, hideNav = false }: LayoutProps) {
  const { isAuthenticated, login } = useAuth();
  const { data: isAdmin } = useIsAdmin();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdminPage = pathname.startsWith("/admin");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* ── Sticky header ── */}
      <header className="sticky top-0 z-40 bg-card border-b border-border shadow-sm">
        <div className="flex items-center justify-between px-4 h-14 max-w-lg mx-auto">
          <Link
            to="/"
            data-ocid="header.home_link"
            className="flex items-center gap-1.5 select-none"
          >
            <span className="text-xl font-black tracking-tight text-foreground font-display">
              Swift<span className="text-accent">Cart</span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <Link to="/admin" data-ocid="header.admin_link">
                <Button
                  variant="ghost"
                  size="sm"
                  className={`gap-1 text-xs font-semibold ${
                    isAdminPage
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground"
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Admin
                </Button>
              </Link>
            )}

            {!isAuthenticated && (
              <Button
                size="sm"
                variant="outline"
                className="gap-1.5 text-xs font-semibold border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                onClick={login}
                data-ocid="header.login_button"
              >
                <LogIn className="w-3.5 h-3.5" />
                Login
              </Button>
            )}
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main
        className="flex-1 w-full max-w-lg mx-auto"
        style={{ paddingBottom: hideNav ? 0 : 56 }}
      >
        {children}
      </main>

      {/* ── Bottom navigation ── */}
      {!hideNav && <BottomNav />}

      {/* ── Footer ── */}
      <footer
        className="bg-muted/40 border-t border-border text-center text-[11px] text-muted-foreground py-2"
        style={{ marginBottom: hideNav ? 0 : 56 }}
      >
        © {new Date().getFullYear()}.{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
            typeof window !== "undefined" ? window.location.hostname : "",
          )}`}
          className="hover:text-primary transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Built with love using caffeine.ai
        </a>
      </footer>
    </div>
  );
}
