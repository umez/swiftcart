import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useSearch } from "@tanstack/react-router";
import { CheckCircle2, Package, ShoppingBag } from "lucide-react";
import { motion } from "motion/react";
import { Layout } from "../components/Layout";

const ORDER_STEPS = [
  { icon: "✅", label: "Order Confirmed", done: true },
  { icon: "🧑‍🍳", label: "Being Prepared", done: true },
  { icon: "🛵", label: "Out for Delivery", done: false },
  { icon: "🏠", label: "Delivered", done: false },
];

export default function Confirmation() {
  const { orderId } = useSearch({ from: "/confirmation" });
  const displayOrderId = orderId ?? `QD-${String(Date.now()).slice(-6)}`;

  return (
    <Layout>
      <div
        data-ocid="confirmation.page"
        className="flex flex-col items-center pb-8"
      >
        {/* Success hero */}
        <div className="flex flex-col items-center text-center px-6 pt-8 pb-6">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 18,
              delay: 0.1,
            }}
            className="relative mb-5"
          >
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
              <CheckCircle2
                className="w-14 h-14 text-primary"
                strokeWidth={1.5}
              />
            </div>
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.5, type: "spring", stiffness: 400 }}
              className="absolute -bottom-1 -right-1 text-2xl"
            >
              🎉
            </motion.span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <h1 className="text-2xl font-black text-foreground">
              Order Placed!
            </h1>
            <p className="text-muted-foreground text-sm mt-2 max-w-xs mx-auto leading-relaxed">
              Your order is confirmed. Sit back and relax — we'll deliver in
              under 10 minutes! 🚀
            </p>
          </motion.div>
        </div>

        {/* Order ID card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          data-ocid="confirmation.order_card"
          className="w-full mx-4 max-w-sm"
          style={{ width: "calc(100% - 2rem)" }}
        >
          <div className="rounded-2xl bg-card border border-border p-4 mb-3">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Package className="w-4 h-4 text-primary" />
                <span className="text-sm font-black text-foreground">
                  Order Details
                </span>
              </div>
              <span
                data-ocid="confirmation.order_id"
                className="text-sm font-mono font-black text-accent-foreground bg-accent/15 px-2.5 py-0.5 rounded-full"
              >
                {displayOrderId}
              </span>
            </div>
            <Separator className="mb-3" />
            <div className="space-y-2">
              <div className="flex justify-between text-[13px]">
                <span className="text-muted-foreground">Status</span>
                <span className="font-bold text-primary">Confirmed ✓</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-muted-foreground">Est. Delivery</span>
                <span className="font-bold text-foreground">Under 10 mins</span>
              </div>
              <div className="flex justify-between text-[13px]">
                <span className="text-muted-foreground">Payment</span>
                <span className="font-bold text-foreground">On Delivery</span>
              </div>
            </div>
          </div>

          {/* Progress tracker */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="rounded-2xl bg-card border border-border p-4 mb-3"
            data-ocid="confirmation.tracker"
          >
            <h2 className="text-sm font-black text-foreground mb-4">
              Order Status
            </h2>
            <div className="flex items-start justify-between relative">
              {/* Connector line */}
              <div className="absolute top-4 left-0 right-0 h-0.5 bg-border mx-4" />
              <div
                className="absolute top-4 left-0 h-0.5 bg-primary mx-4 transition-smooth"
                style={{ width: "35%" }}
              />

              {ORDER_STEPS.map((step, i) => (
                <div
                  key={step.label}
                  className="flex flex-col items-center gap-1.5 relative z-10 flex-1"
                >
                  <div
                    className={[
                      "w-8 h-8 rounded-full flex items-center justify-center text-sm border-2",
                      step.done
                        ? "bg-primary/10 border-primary"
                        : "bg-muted border-border",
                      i === 2
                        ? "ring-2 ring-primary/30 ring-offset-1 ring-offset-background"
                        : "",
                    ].join(" ")}
                  >
                    {step.icon}
                  </div>
                  <span
                    className={`text-[9px] font-semibold text-center leading-tight max-w-[52px] ${
                      step.done
                        ? "text-primary"
                        : i === 2
                          ? "text-foreground"
                          : "text-muted-foreground"
                    }`}
                  >
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55 }}
            className="flex flex-col gap-2.5"
            data-ocid="confirmation.actions"
          >
            <Link to="/account">
              <Button
                data-ocid="confirmation.orders_button"
                variant="outline"
                className="w-full h-11 font-bold border-2 gap-2"
              >
                <Package className="w-4 h-4" />
                View My Orders
              </Button>
            </Link>
            <Link to="/">
              <Button
                data-ocid="confirmation.home_button"
                className="w-full h-11 bg-accent text-accent-foreground hover:bg-accent/90 font-black gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                Continue Shopping
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </Layout>
  );
}
