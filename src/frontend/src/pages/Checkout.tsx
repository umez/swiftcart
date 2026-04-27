import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useNavigate } from "@tanstack/react-router";
import {
  Banknote,
  CreditCard,
  Loader2,
  MapPin,
  Package,
  Phone,
  User,
} from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import { usePlaceOrder } from "../hooks/use-backend";
import { useCartStore } from "../store/cart";
import { formatPrice } from "../types";

type PaymentMethod = "cod" | "card";

export default function Checkout() {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [postal, setPostal] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("cod");

  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const placeOrder = usePlaceOrder();
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();

  // Redirect unauthenticated users
  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/cart" });
    }
  }, [isAuthenticated, navigate]);

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0 && !placeOrder.isSuccess) {
      navigate({ to: "/" });
    }
  }, [items.length, placeOrder.isSuccess, navigate]);

  const fullAddress = [fullName, phone, street, city, postal]
    .filter(Boolean)
    .join(", ");

  const isFormValid =
    fullName.trim() &&
    phone.trim() &&
    street.trim() &&
    city.trim() &&
    postal.trim();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!isFormValid || items.length === 0) return;
    try {
      const order = await placeOrder.mutateAsync({
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: BigInt(i.quantity),
        })),
        address: fullAddress,
      });
      clearCart();
      navigate({
        to: "/confirmation",
        search: {
          orderId: `QD-${String(order?.id ?? "").slice(-6) || String(Date.now()).slice(-6)}`,
        },
      });
    } catch {
      toast.error("Failed to place order. Please try again.");
    }
  }

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-5 px-6 text-center">
          <span className="text-5xl">🔐</span>
          <div>
            <p className="font-black text-xl text-foreground">Login Required</p>
            <p className="text-sm text-muted-foreground mt-2">
              Please log in to complete your order.
            </p>
          </div>
          <Button
            data-ocid="checkout.login_button"
            onClick={login}
            className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold h-11 px-8"
          >
            Login to Continue
          </Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <form
        data-ocid="checkout.page"
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 pb-6"
      >
        {/* Page title */}
        <div className="px-4 pt-4 pb-1">
          <h1 className="text-xl font-black text-foreground">Checkout</h1>
          <p className="text-xs text-muted-foreground mt-0.5">
            Complete your delivery details
          </p>
        </div>

        {/* Delivery address form */}
        <div className="mx-4 rounded-2xl bg-card border border-border p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-black text-foreground">
              Delivery Address
            </h2>
          </div>

          {/* Full name */}
          <div className="space-y-1.5">
            <Label
              htmlFor="fullName"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Full Name
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input
                id="fullName"
                data-ocid="checkout.name_input"
                placeholder="Rahul Sharma"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="pl-9 h-10 text-sm"
                required
                autoComplete="name"
              />
            </div>
          </div>

          {/* Phone */}
          <div className="space-y-1.5">
            <Label
              htmlFor="phone"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Phone Number
            </Label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input
                id="phone"
                data-ocid="checkout.phone_input"
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="pl-9 h-10 text-sm"
                required
                type="tel"
                autoComplete="tel"
              />
            </div>
          </div>

          {/* Street address */}
          <div className="space-y-1.5">
            <Label
              htmlFor="street"
              className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
            >
              Street Address
            </Label>
            <Input
              id="street"
              data-ocid="checkout.address_input"
              placeholder="Flat 4B, Sunrise Apartments, MG Road"
              value={street}
              onChange={(e) => setStreet(e.target.value)}
              className="h-10 text-sm"
              required
              autoComplete="street-address"
            />
          </div>

          {/* City + Postal side by side */}
          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="city"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
              >
                City
              </Label>
              <Input
                id="city"
                data-ocid="checkout.city_input"
                placeholder="Mumbai"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="h-10 text-sm"
                required
                autoComplete="address-level2"
              />
            </div>
            <div className="space-y-1.5">
              <Label
                htmlFor="postal"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
              >
                Postal Code
              </Label>
              <Input
                id="postal"
                data-ocid="checkout.postal_input"
                placeholder="400001"
                value={postal}
                onChange={(e) => setPostal(e.target.value)}
                className="h-10 text-sm"
                required
                autoComplete="postal-code"
              />
            </div>
          </div>
        </div>

        {/* Payment method */}
        <div className="mx-4 rounded-2xl bg-card border border-border p-4">
          <div className="flex items-center gap-2 mb-3">
            <CreditCard className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-black text-foreground">
              Payment Method
            </h2>
          </div>
          <div className="space-y-2">
            <button
              type="button"
              data-ocid="checkout.cod_toggle"
              onClick={() => setPayment("cod")}
              className={[
                "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-smooth text-left",
                payment === "cod"
                  ? "border-accent bg-accent/8"
                  : "border-border bg-background",
              ].join(" ")}
            >
              <Banknote
                className={`w-5 h-5 ${payment === "cod" ? "text-accent-foreground" : "text-muted-foreground"}`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-foreground">
                  Cash on Delivery
                </p>
                <p className="text-[11px] text-muted-foreground">
                  Pay when your order arrives
                </p>
              </div>
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${payment === "cod" ? "border-accent bg-accent" : "border-muted-foreground"}`}
              >
                {payment === "cod" && (
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-foreground" />
                )}
              </div>
            </button>

            <button
              type="button"
              data-ocid="checkout.card_toggle"
              onClick={() => setPayment("card")}
              className={[
                "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-smooth text-left",
                payment === "card"
                  ? "border-accent bg-accent/8"
                  : "border-border bg-background",
              ].join(" ")}
            >
              <CreditCard
                className={`w-5 h-5 ${payment === "card" ? "text-accent-foreground" : "text-muted-foreground"}`}
              />
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-bold text-foreground">
                  Card Payment
                </p>
                <p className="text-[11px] text-muted-foreground flex items-center gap-1">
                  Visa, Mastercard, UPI
                  <Badge
                    variant="outline"
                    className="text-[9px] h-3.5 py-0 px-1 ml-0.5 border-muted-foreground/30"
                  >
                    Mock
                  </Badge>
                </p>
              </div>
              <div
                className={`w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${payment === "card" ? "border-accent bg-accent" : "border-muted-foreground"}`}
              >
                {payment === "card" && (
                  <div className="w-1.5 h-1.5 rounded-full bg-accent-foreground" />
                )}
              </div>
            </button>
          </div>
        </div>

        {/* Order summary */}
        <div className="mx-4 rounded-2xl bg-card border border-border p-4">
          <div className="flex items-center gap-2 mb-3">
            <Package className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-black text-foreground">
              Order Summary
            </h2>
          </div>
          <div className="space-y-2">
            {items.map((item, idx) => (
              <div
                key={item.product.id.toString()}
                data-ocid={`checkout.item.${idx + 1}`}
                className="flex items-center justify-between text-sm gap-2"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-5 h-5 flex-shrink-0 text-[10px] font-black bg-muted rounded flex items-center justify-center text-muted-foreground">
                    {item.quantity}×
                  </span>
                  <span className="text-[13px] text-foreground truncate">
                    {item.product.name}
                  </span>
                </div>
                <span className="font-bold text-[13px] flex-shrink-0">
                  {formatPrice(Number(item.product.price) * item.quantity)}
                </span>
              </div>
            ))}
          </div>
          <Separator className="my-3" />
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-semibold">{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Delivery</span>
              <span className="font-bold text-primary">FREE</span>
            </div>
          </div>
          <Separator className="my-3" />
          <div className="flex justify-between font-black text-[15px]">
            <span>Total</span>
            <span>{formatPrice(totalPrice)}</span>
          </div>
        </div>

        {/* Place order CTA */}
        <div className="px-4">
          {!isFormValid && (
            <p
              data-ocid="checkout.form_error"
              className="text-[11px] text-muted-foreground text-center mb-2"
            >
              Please fill in all delivery details to continue
            </p>
          )}
          <Button
            data-ocid="checkout.submit_button"
            type="submit"
            className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-black text-base rounded-xl shadow-sm disabled:opacity-50"
            disabled={
              placeOrder.isPending || !isFormValid || items.length === 0
            }
          >
            {placeOrder.isPending ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
                Placing Order…
              </>
            ) : (
              `Place Order · ${formatPrice(totalPrice)}`
            )}
          </Button>
        </div>
      </form>
    </Layout>
  );
}
