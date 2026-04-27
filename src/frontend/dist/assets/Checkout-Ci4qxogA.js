import { r as reactExports, u as useNavigate, j as jsxRuntimeExports } from "./index-BmMKUfJf.js";
import { B as Badge, f as formatPrice } from "./types-C0xjmAWL.js";
import { c as createLucideIcon, u as useAuth, B as Button } from "./use-auth-DgO0tfHQ.js";
import { I as Input } from "./input-DE1NtynP.js";
import { L as Label, u as ue } from "./index-DRE8MNWT.js";
import { S as Separator } from "./separator-Bc8h0szY.js";
import { d as useCartStore, e as usePlaceOrder, L as Layout, U as User } from "./Layout-BNiP0AGu.js";
import { P as Package } from "./package-CNuzd_RW.js";
import { L as LoaderCircle } from "./loader-circle-DvMBdMtj.js";
import "./index-D_A-0FST.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "20", height: "12", x: "2", y: "6", rx: "2", key: "9lu3g6" }],
  ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ["path", { d: "M6 12h.01M18 12h.01", key: "113zkx" }]
];
const Banknote = createLucideIcon("banknote", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);
function Checkout() {
  const [fullName, setFullName] = reactExports.useState("");
  const [phone, setPhone] = reactExports.useState("");
  const [street, setStreet] = reactExports.useState("");
  const [city, setCity] = reactExports.useState("");
  const [postal, setPostal] = reactExports.useState("");
  const [payment, setPayment] = reactExports.useState("cod");
  const items = useCartStore((s) => s.items);
  const clearCart = useCartStore((s) => s.clearCart);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const placeOrder = usePlaceOrder();
  const navigate = useNavigate();
  const { isAuthenticated, login } = useAuth();
  reactExports.useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: "/cart" });
    }
  }, [isAuthenticated, navigate]);
  reactExports.useEffect(() => {
    if (items.length === 0 && !placeOrder.isSuccess) {
      navigate({ to: "/" });
    }
  }, [items.length, placeOrder.isSuccess, navigate]);
  const fullAddress = [fullName, phone, street, city, postal].filter(Boolean).join(", ");
  const isFormValid = fullName.trim() && phone.trim() && street.trim() && city.trim() && postal.trim();
  async function handleSubmit(e) {
    e.preventDefault();
    if (!isFormValid || items.length === 0) return;
    try {
      const order = await placeOrder.mutateAsync({
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: BigInt(i.quantity)
        })),
        address: fullAddress
      });
      clearCart();
      navigate({
        to: "/confirmation",
        search: {
          orderId: `QD-${String((order == null ? void 0 : order.id) ?? "").slice(-6) || String(Date.now()).slice(-6)}`
        }
      });
    } catch {
      ue.error("Failed to place order. Please try again.");
    }
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center min-h-[60vh] gap-5 px-6 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl", children: "🔐" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-black text-xl text-foreground", children: "Login Required" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2", children: "Please log in to complete your order." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          "data-ocid": "checkout.login_button",
          onClick: login,
          className: "bg-accent text-accent-foreground hover:bg-accent/90 font-bold h-11 px-8",
          children: "Login to Continue"
        }
      )
    ] }) });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "form",
    {
      "data-ocid": "checkout.page",
      onSubmit: handleSubmit,
      className: "flex flex-col gap-4 pb-6",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-black text-foreground", children: "Checkout" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Complete your delivery details" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 rounded-2xl bg-card border border-border p-4 space-y-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-black text-foreground", children: "Delivery Address" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "fullName",
                className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                children: "Full Name"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "fullName",
                  "data-ocid": "checkout.name_input",
                  placeholder: "Rahul Sharma",
                  value: fullName,
                  onChange: (e) => setFullName(e.target.value),
                  className: "pl-9 h-10 text-sm",
                  required: true,
                  autoComplete: "name"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "phone",
                className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                children: "Phone Number"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "phone",
                  "data-ocid": "checkout.phone_input",
                  placeholder: "+91 98765 43210",
                  value: phone,
                  onChange: (e) => setPhone(e.target.value),
                  className: "pl-9 h-10 text-sm",
                  required: true,
                  type: "tel",
                  autoComplete: "tel"
                }
              )
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Label,
              {
                htmlFor: "street",
                className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                children: "Street Address"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Input,
              {
                id: "street",
                "data-ocid": "checkout.address_input",
                placeholder: "Flat 4B, Sunrise Apartments, MG Road",
                value: street,
                onChange: (e) => setStreet(e.target.value),
                className: "h-10 text-sm",
                required: true,
                autoComplete: "street-address"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "city",
                  className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                  children: "City"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "city",
                  "data-ocid": "checkout.city_input",
                  placeholder: "Mumbai",
                  value: city,
                  onChange: (e) => setCity(e.target.value),
                  className: "h-10 text-sm",
                  required: true,
                  autoComplete: "address-level2"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Label,
                {
                  htmlFor: "postal",
                  className: "text-xs font-semibold text-muted-foreground uppercase tracking-wide",
                  children: "Postal Code"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  id: "postal",
                  "data-ocid": "checkout.postal_input",
                  placeholder: "400001",
                  value: postal,
                  onChange: (e) => setPostal(e.target.value),
                  className: "h-10 text-sm",
                  required: true,
                  autoComplete: "postal-code"
                }
              )
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 rounded-2xl bg-card border border-border p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-black text-foreground", children: "Payment Method" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "checkout.cod_toggle",
                onClick: () => setPayment("cod"),
                className: [
                  "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-smooth text-left",
                  payment === "cod" ? "border-accent bg-accent/8" : "border-border bg-background"
                ].join(" "),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Banknote,
                    {
                      className: `w-5 h-5 ${payment === "cod" ? "text-accent-foreground" : "text-muted-foreground"}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] font-bold text-foreground", children: "Cash on Delivery" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Pay when your order arrives" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${payment === "cod" ? "border-accent bg-accent" : "border-muted-foreground"}`,
                      children: payment === "cod" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-accent-foreground" })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "button",
              {
                type: "button",
                "data-ocid": "checkout.card_toggle",
                onClick: () => setPayment("card"),
                className: [
                  "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-smooth text-left",
                  payment === "card" ? "border-accent bg-accent/8" : "border-border bg-background"
                ].join(" "),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    CreditCard,
                    {
                      className: `w-5 h-5 ${payment === "card" ? "text-accent-foreground" : "text-muted-foreground"}`
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] font-bold text-foreground", children: "Card Payment" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground flex items-center gap-1", children: [
                      "Visa, Mastercard, UPI",
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Badge,
                        {
                          variant: "outline",
                          className: "text-[9px] h-3.5 py-0 px-1 ml-0.5 border-muted-foreground/30",
                          children: "Mock"
                        }
                      )
                    ] })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: `w-4 h-4 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${payment === "card" ? "border-accent bg-accent" : "border-muted-foreground"}`,
                      children: payment === "card" && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-1.5 h-1.5 rounded-full bg-accent-foreground" })
                    }
                  )
                ]
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 rounded-2xl bg-card border border-border p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-black text-foreground", children: "Order Summary" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              "data-ocid": `checkout.item.${idx + 1}`,
              className: "flex items-center justify-between text-sm gap-2",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 min-w-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "w-5 h-5 flex-shrink-0 text-[10px] font-black bg-muted rounded flex items-center justify-center text-muted-foreground", children: [
                    item.quantity,
                    "×"
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[13px] text-foreground truncate", children: item.product.name })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-[13px] flex-shrink-0", children: formatPrice(Number(item.product.price) * item.quantity) })
              ]
            },
            item.product.id.toString()
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Subtotal" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatPrice(totalPrice) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Delivery" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary", children: "FREE" })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-black text-[15px]", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Total" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: formatPrice(totalPrice) })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4", children: [
          !isFormValid && /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              "data-ocid": "checkout.form_error",
              className: "text-[11px] text-muted-foreground text-center mb-2",
              children: "Please fill in all delivery details to continue"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "checkout.submit_button",
              type: "submit",
              className: "w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-black text-base rounded-xl shadow-sm disabled:opacity-50",
              disabled: placeOrder.isPending || !isFormValid || items.length === 0,
              children: placeOrder.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LoaderCircle, { className: "w-4 h-4 animate-spin mr-2" }),
                "Placing Order…"
              ] }) : `Place Order · ${formatPrice(totalPrice)}`
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  Checkout as default
};
