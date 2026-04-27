import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  LogIn,
  LogOut,
  Package,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import { useIsAdmin, useMyOrders } from "../hooks/use-backend";
import type { Order } from "../types";
import { formatPrice, getOrderStatusLabel } from "../types";

// ─── Helpers ─────────────────────────────────────────────────────────────────

function truncateId(id: string, len = 8): string {
  return id.length > len ? `${id.slice(0, len)}…` : id;
}

function formatDate(nanos: bigint): string {
  const ms = Number(nanos) / 1_000_000;
  return new Date(ms).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

// ─── Status badge colours ────────────────────────────────────────────────────

function statusClass(label: string): string {
  switch (label) {
    case "Delivered":
      return "bg-primary text-primary-foreground";
    case "Confirmed":
      return "bg-secondary text-secondary-foreground";
    case "Cancelled":
      return "bg-destructive text-destructive-foreground";
    default:
      return "bg-muted text-muted-foreground border border-border";
  }
}

// ─── OrderRow ────────────────────────────────────────────────────────────────

function OrderRow({ order, idx }: { order: Order; idx: number }) {
  const [expanded, setExpanded] = useState(false);
  const statusLabel = getOrderStatusLabel(order.status);

  return (
    <div
      data-ocid={`account.order.item.${idx + 1}`}
      className="border border-border rounded-xl overflow-hidden"
    >
      {/* Summary row */}
      <button
        type="button"
        data-ocid={`account.order.toggle.${idx + 1}`}
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-3.5 py-3 bg-card hover:bg-muted/40 transition-colors"
        aria-expanded={expanded}
      >
        <div className="text-left min-w-0">
          <div className="flex items-center gap-2">
            <p className="text-[12px] font-bold text-foreground font-mono">
              #{truncateId(order.id.toString())}
            </p>
            <Badge
              className={`text-[10px] px-1.5 py-0 ${statusClass(statusLabel)}`}
            >
              {statusLabel}
            </Badge>
          </div>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            {formatDate(order.createdAt)} · {order.items.length} item
            {order.items.length !== 1 ? "s" : ""} ·{" "}
            {formatPrice(order.totalAmount)}
          </p>
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground flex-shrink-0 ml-2" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground flex-shrink-0 ml-2" />
        )}
      </button>

      {/* Expanded items */}
      {expanded && (
        <div className="bg-muted/30 border-t border-border divide-y divide-border">
          {order.items.map((item, i) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: stable list
              key={i}
              className="flex items-center justify-between px-3.5 py-2"
            >
              <div className="min-w-0">
                <p className="text-[12px] font-semibold text-foreground truncate">
                  {item.productName}
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Qty: {item.quantity.toString()} ×{" "}
                  {formatPrice(item.unitPrice)}
                </p>
              </div>
              <p className="text-[12px] font-bold text-foreground ml-3 flex-shrink-0">
                {formatPrice(item.unitPrice * item.quantity)}
              </p>
            </div>
          ))}
          <div className="flex justify-between px-3.5 py-2 bg-card">
            <p className="text-[12px] font-bold text-foreground">Total</p>
            <p className="text-[12px] font-black text-primary">
              {formatPrice(order.totalAmount)}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Account page ─────────────────────────────────────────────────────────────

export default function Account() {
  const { isAuthenticated, isInitializing, principal, login, logout } =
    useAuth();
  const { data: orders = [], isLoading } = useMyOrders();
  const { data: isAdmin } = useIsAdmin();

  if (isInitializing) {
    return (
      <Layout>
        <div className="p-4 space-y-3">
          <Skeleton className="h-20 rounded-xl" />
          <Skeleton className="h-12 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
          <Skeleton className="h-16 rounded-xl" />
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return (
      <Layout>
        <div
          data-ocid="account.page"
          className="flex flex-col items-center justify-center min-h-[60vh] gap-5 px-6 text-center"
        >
          <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
            <span className="text-4xl">👤</span>
          </div>
          <div>
            <h1 className="text-xl font-black text-foreground">Your Account</h1>
            <p className="text-sm text-muted-foreground mt-1">
              Log in to view your profile and order history
            </p>
          </div>
          <Button
            data-ocid="account.login_button"
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold gap-2 w-full max-w-xs"
            onClick={login}
          >
            <LogIn className="w-4 h-4" />
            Login with Internet Identity
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div data-ocid="account.page" className="pb-6">
        {/* ── Profile section ── */}
        <div className="bg-card border-b border-border px-4 py-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <span className="text-2xl">👤</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[11px] text-muted-foreground font-medium">
                Principal ID
              </p>
              <p className="text-[12px] font-mono text-foreground truncate">
                {principal ?? "—"}
              </p>
            </div>
          </div>

          {/* Admin Dashboard CTA */}
          {isAdmin && (
            <Link to="/admin" data-ocid="account.admin_link">
              <Button
                type="button"
                className="w-full gap-2 bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
              >
                <ShieldCheck className="w-4 h-4" />
                Admin Dashboard
              </Button>
            </Link>
          )}
        </div>

        {/* ── Orders section ── */}
        <div className="px-4 pt-4">
          <h2 className="text-sm font-black text-foreground mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-primary" />
            My Orders
          </h2>

          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-[60px] rounded-xl" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div
              data-ocid="account.orders_empty_state"
              className="flex flex-col items-center justify-center py-10 gap-3 text-center"
            >
              <div className="w-14 h-14 rounded-full bg-muted flex items-center justify-center">
                <Package className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  No orders yet
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Your order history will appear here
                </p>
              </div>
              <Link to="/">
                <Button
                  type="button"
                  data-ocid="account.shop_button"
                  size="sm"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold"
                >
                  Start Shopping
                </Button>
              </Link>
            </div>
          ) : (
            <div data-ocid="account.orders_list" className="space-y-2">
              {orders.map((order, idx) => (
                <OrderRow key={order.id.toString()} order={order} idx={idx} />
              ))}
            </div>
          )}
        </div>

        {/* ── Logout ── */}
        <div className="px-4 pt-6">
          <Button
            type="button"
            data-ocid="account.logout_button"
            variant="outline"
            className="w-full gap-2 text-destructive border-destructive/40 hover:bg-destructive hover:text-destructive-foreground font-semibold"
            onClick={logout}
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </div>
    </Layout>
  );
}
