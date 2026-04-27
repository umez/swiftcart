import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useNavigate } from "@tanstack/react-router";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import { useCartStore } from "../store/cart";
import { formatPrice } from "../types";

export default function Cart() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const totalItems = useCartStore((s) => s.totalItems());
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();

  return (
    <Layout>
      <div data-ocid="cart.page" className="flex flex-col pb-4">
        {/* Header */}
        <div className="px-4 pt-4 pb-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-black text-foreground">Your Cart</h1>
            <p className="text-xs text-muted-foreground mt-0.5">
              {totalItems} item{totalItems !== 1 ? "s" : ""} added
            </p>
          </div>
          {items.length > 0 && (
            <Badge
              variant="secondary"
              className="text-xs font-bold bg-accent/15 text-accent-foreground border-accent/30"
            >
              🚀 10-min delivery
            </Badge>
          )}
        </div>

        {/* Empty state */}
        {items.length === 0 ? (
          <motion.div
            data-ocid="cart.empty_state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center flex-1 gap-5 py-16 text-center px-6 min-h-[60vh]"
          >
            <div className="relative">
              <div className="w-28 h-28 rounded-full bg-muted flex items-center justify-center">
                <ShoppingBag className="w-14 h-14 text-muted-foreground/50" />
              </div>
              <span className="absolute -bottom-1 -right-1 text-3xl">😢</span>
            </div>
            <div>
              <p className="font-black text-foreground text-xl">
                Your cart is empty
              </p>
              <p className="text-sm text-muted-foreground mt-2 max-w-[220px] mx-auto leading-relaxed">
                Looks like you haven't added any groceries yet. Time to shop!
              </p>
            </div>
            <Link to="/" data-ocid="cart.shop_link">
              <Button
                data-ocid="cart.shop_button"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold h-11 px-8"
              >
                Start Shopping
              </Button>
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Cart items list */}
            <div className="flex-1" data-ocid="cart.list">
              <AnimatePresence initial={false}>
                {items.map((item, idx) => (
                  <motion.div
                    key={item.product.id.toString()}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ duration: 0.2 }}
                    data-ocid={`cart.item.${idx + 1}`}
                    className="flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-0"
                  >
                    {/* Product image */}
                    <div className="w-16 h-16 rounded-xl bg-muted overflow-hidden flex-shrink-0 border border-border">
                      {item.product.imageUrl ? (
                        <img
                          src={item.product.imageUrl}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          🛒
                        </div>
                      )}
                    </div>

                    {/* Product info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-foreground leading-tight line-clamp-2">
                        {item.product.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5">
                        {item.product.unit}
                      </p>
                      <p className="text-[14px] font-black text-foreground mt-1">
                        {formatPrice(item.product.price)}
                      </p>
                    </div>

                    {/* Qty controls + remove */}
                    <div className="flex flex-col items-end gap-2">
                      <button
                        type="button"
                        data-ocid={`cart.delete_button.${idx + 1}`}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                        onClick={() => removeItem(item.product.id)}
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center border border-border rounded-lg overflow-hidden h-8 bg-card">
                        <button
                          type="button"
                          data-ocid={`cart.minus_button.${idx + 1}`}
                          className="w-8 h-full flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                          onClick={() =>
                            item.quantity === 1
                              ? removeItem(item.product.id)
                              : updateQuantity(
                                  item.product.id,
                                  item.quantity - 1,
                                )
                          }
                          aria-label="Decrease quantity"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 h-full flex items-center justify-center text-[13px] font-bold border-x border-border bg-accent/10 text-accent-foreground">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          data-ocid={`cart.plus_button.${idx + 1}`}
                          className="w-8 h-full flex items-center justify-center text-foreground hover:bg-muted transition-colors"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <p className="text-[11px] font-bold text-muted-foreground">
                        {formatPrice(
                          Number(item.product.price) * item.quantity,
                        )}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Auth prompt for unauthenticated users */}
            {!isAuthenticated && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                data-ocid="cart.auth_prompt"
                className="mx-4 mb-3 p-3.5 rounded-xl bg-primary/8 border border-primary/20 flex items-center gap-3"
              >
                <span className="text-xl">🔐</span>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-bold text-foreground">
                    Login to checkout
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Your cart is saved. Login to place your order.
                  </p>
                </div>
                <button
                  type="button"
                  data-ocid="cart.login_prompt_button"
                  onClick={login}
                  className="text-[12px] font-black text-primary whitespace-nowrap hover:underline"
                >
                  Login →
                </button>
              </motion.div>
            )}

            {/* Order summary + CTA */}
            <div className="mx-4 rounded-2xl bg-card border border-border p-4 mt-1">
              <h2 className="text-sm font-bold text-foreground mb-3">
                Bill Summary
              </h2>
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">
                    Items ({totalItems})
                  </span>
                  <span className="font-semibold">
                    {formatPrice(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Delivery fee</span>
                  <span className="font-bold text-primary">FREE</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Platform fee</span>
                  <span className="font-bold text-primary">FREE</span>
                </div>
              </div>
              <Separator className="my-3" />
              <div className="flex justify-between font-black text-[15px] mb-4">
                <span>Grand Total</span>
                <span className="text-foreground">
                  {formatPrice(totalPrice)}
                </span>
              </div>

              {isAuthenticated ? (
                <Button
                  data-ocid="cart.checkout_button"
                  className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-black text-base rounded-xl shadow-sm"
                  onClick={() => navigate({ to: "/checkout" })}
                >
                  Proceed to Checkout →
                </Button>
              ) : (
                <Button
                  data-ocid="cart.login_button"
                  className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-black text-base rounded-xl shadow-sm"
                  onClick={login}
                >
                  Login to Checkout →
                </Button>
              )}
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
