import { Link, useRouterState } from "@tanstack/react-router";
import { Home, LayoutGrid, ShoppingCart, User } from "lucide-react";
import { useCartStore } from "../store/cart";

const tabs = [
  { to: "/", label: "Home", Icon: Home, ocid: "nav.home_tab" },
  {
    to: "/categories",
    label: "Categories",
    Icon: LayoutGrid,
    ocid: "nav.categories_tab",
  },
  { to: "/cart", label: "Cart", Icon: ShoppingCart, ocid: "nav.cart_tab" },
  { to: "/account", label: "Account", Icon: User, ocid: "nav.account_tab" },
] as const;

export function BottomNav() {
  const location = useRouterState({ select: (s) => s.location.pathname });
  const totalItems = useCartStore((s) => s.totalItems());

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border"
      style={{ height: 56 }}
      aria-label="Bottom navigation"
    >
      <div className="flex h-full max-w-lg mx-auto">
        {tabs.map(({ to, label, Icon, ocid }) => {
          const isActive =
            to === "/" ? location === "/" : location.startsWith(to);

          return (
            <Link
              key={to}
              to={to}
              data-ocid={ocid}
              className={[
                "flex flex-1 flex-col items-center justify-center gap-0.5 relative transition-colors duration-150",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground",
              ].join(" ")}
              aria-current={isActive ? "page" : undefined}
            >
              <span className="relative">
                <Icon
                  className={`w-5 h-5 ${isActive ? "stroke-[2.5]" : "stroke-[1.75]"}`}
                  aria-hidden="true"
                />
                {label === "Cart" && totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-2 min-w-[16px] h-4 px-0.5 bg-accent text-accent-foreground rounded-full text-[10px] font-bold flex items-center justify-center leading-none">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </span>
              <span
                className={`text-[10px] font-medium leading-none ${isActive ? "font-semibold" : ""}`}
              >
                {label}
              </span>
              {isActive && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-b-full" />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
