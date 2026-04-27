import { a as useSearch, j as jsxRuntimeExports, L as Link } from "./index-BmMKUfJf.js";
import { c as createLucideIcon, B as Button } from "./use-auth-DgO0tfHQ.js";
import { S as Separator } from "./separator-Bc8h0szY.js";
import { L as Layout } from "./Layout-BNiP0AGu.js";
import { m as motion } from "./proxy-C7wj8ITe.js";
import { P as Package } from "./package-CNuzd_RW.js";
import { S as ShoppingBag } from "./shopping-bag-C1BihidC.js";
import "./index-D_A-0FST.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode);
const ORDER_STEPS = [
  { icon: "✅", label: "Order Confirmed", done: true },
  { icon: "🧑‍🍳", label: "Being Prepared", done: true },
  { icon: "🛵", label: "Out for Delivery", done: false },
  { icon: "🏠", label: "Delivered", done: false }
];
function Confirmation() {
  const { orderId } = useSearch({ from: "/confirmation" });
  const displayOrderId = orderId ?? `QD-${String(Date.now()).slice(-6)}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": "confirmation.page",
      className: "flex flex-col items-center pb-8",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center text-center px-6 pt-8 pb-6", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { scale: 0, opacity: 0 },
              animate: { scale: 1, opacity: 1 },
              transition: {
                type: "spring",
                stiffness: 260,
                damping: 18,
                delay: 0.1
              },
              className: "relative mb-5",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                  CircleCheck,
                  {
                    className: "w-14 h-14 text-primary",
                    strokeWidth: 1.5
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  motion.span,
                  {
                    initial: { scale: 0 },
                    animate: { scale: 1 },
                    transition: { delay: 0.5, type: "spring", stiffness: 400 },
                    className: "absolute -bottom-1 -right-1 text-2xl",
                    children: "🎉"
                  }
                )
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.25 },
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-black text-foreground", children: "Order Placed!" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-2 max-w-xs mx-auto leading-relaxed", children: "Your order is confirmed. Sit back and relax — we'll deliver in under 10 minutes! 🚀" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 12 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.35 },
            "data-ocid": "confirmation.order_card",
            className: "w-full mx-4 max-w-sm",
            style: { width: "calc(100% - 2rem)" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl bg-card border border-border p-4 mb-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4 text-primary" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-black text-foreground", children: "Order Details" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "span",
                    {
                      "data-ocid": "confirmation.order_id",
                      className: "text-sm font-mono font-black text-accent-foreground bg-accent/15 px-2.5 py-0.5 rounded-full",
                      children: displayOrderId
                    }
                  )
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "mb-3" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[13px]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary", children: "Confirmed ✓" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[13px]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Est. Delivery" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: "Under 10 mins" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-[13px]", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Payment" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-foreground", children: "On Delivery" })
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.45 },
                  className: "rounded-2xl bg-card border border-border p-4 mb-3",
                  "data-ocid": "confirmation.tracker",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-black text-foreground mb-4", children: "Order Status" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between relative", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-4 left-0 right-0 h-0.5 bg-border mx-4" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "absolute top-4 left-0 h-0.5 bg-primary mx-4 transition-smooth",
                          style: { width: "35%" }
                        }
                      ),
                      ORDER_STEPS.map((step, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                        "div",
                        {
                          className: "flex flex-col items-center gap-1.5 relative z-10 flex-1",
                          children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "div",
                              {
                                className: [
                                  "w-8 h-8 rounded-full flex items-center justify-center text-sm border-2",
                                  step.done ? "bg-primary/10 border-primary" : "bg-muted border-border",
                                  i === 2 ? "ring-2 ring-primary/30 ring-offset-1 ring-offset-background" : ""
                                ].join(" "),
                                children: step.icon
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              "span",
                              {
                                className: `text-[9px] font-semibold text-center leading-tight max-w-[52px] ${step.done ? "text-primary" : i === 2 ? "text-foreground" : "text-muted-foreground"}`,
                                children: step.label
                              }
                            )
                          ]
                        },
                        step.label
                      ))
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 10 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: 0.55 },
                  className: "flex flex-col gap-2.5",
                  "data-ocid": "confirmation.actions",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/account", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        "data-ocid": "confirmation.orders_button",
                        variant: "outline",
                        className: "w-full h-11 font-bold border-2 gap-2",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "w-4 h-4" }),
                          "View My Orders"
                        ]
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        "data-ocid": "confirmation.home_button",
                        className: "w-full h-11 bg-accent text-accent-foreground hover:bg-accent/90 font-black gap-2",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-4 h-4" }),
                          "Continue Shopping"
                        ]
                      }
                    ) })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  ) });
}
export {
  Confirmation as default
};
