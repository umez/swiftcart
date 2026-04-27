import { u as useNavigate, j as jsxRuntimeExports, L as Link } from "./index-BmMKUfJf.js";
import { B as Badge, f as formatPrice } from "./types-C0xjmAWL.js";
import { u as useAuth, B as Button } from "./use-auth-DgO0tfHQ.js";
import { S as Separator } from "./separator-Bc8h0szY.js";
import { d as useCartStore, L as Layout } from "./Layout-BNiP0AGu.js";
import { m as motion } from "./proxy-C7wj8ITe.js";
import { S as ShoppingBag } from "./shopping-bag-C1BihidC.js";
import { A as AnimatePresence, M as Minus } from "./index-D5kdKcKH.js";
import { T as Trash2 } from "./trash-2-nATi1Php.js";
import { P as Plus } from "./plus-saseRjvE.js";
import "./index-D_A-0FST.js";
function Cart() {
  const items = useCartStore((s) => s.items);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const totalPrice = useCartStore((s) => s.totalPrice());
  const totalItems = useCartStore((s) => s.totalItems());
  const { isAuthenticated, login } = useAuth();
  const navigate = useNavigate();
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "cart.page", className: "flex flex-col pb-4", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-4 pb-3 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-xl font-black text-foreground", children: "Your Cart" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground mt-0.5", children: [
          totalItems,
          " item",
          totalItems !== 1 ? "s" : "",
          " added"
        ] })
      ] }),
      items.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
        Badge,
        {
          variant: "secondary",
          className: "text-xs font-bold bg-accent/15 text-accent-foreground border-accent/30",
          children: "🚀 10-min delivery"
        }
      )
    ] }),
    items.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        "data-ocid": "cart.empty_state",
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "flex flex-col items-center justify-center flex-1 gap-5 py-16 text-center px-6 min-h-[60vh]",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-28 h-28 rounded-full bg-muted flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-14 h-14 text-muted-foreground/50" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute -bottom-1 -right-1 text-3xl", children: "😢" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-black text-foreground text-xl", children: "Your cart is empty" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 max-w-[220px] mx-auto leading-relaxed", children: "Looks like you haven't added any groceries yet. Time to shop!" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "data-ocid": "cart.shop_link", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "cart.shop_button",
              className: "bg-accent text-accent-foreground hover:bg-accent/90 font-bold h-11 px-8",
              children: "Start Shopping"
            }
          ) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1", "data-ocid": "cart.list", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { initial: false, children: items.map((item, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          layout: true,
          initial: { opacity: 0, x: -20 },
          animate: { opacity: 1, x: 0 },
          exit: { opacity: 0, x: 20, height: 0 },
          transition: { duration: 0.2 },
          "data-ocid": `cart.item.${idx + 1}`,
          className: "flex items-center gap-3 px-4 py-3.5 border-b border-border last:border-0",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-xl bg-muted overflow-hidden flex-shrink-0 border border-border", children: item.product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: item.product.imageUrl,
                alt: item.product.name,
                className: "w-full h-full object-cover",
                loading: "lazy"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-2xl", children: "🛒" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] font-semibold text-foreground leading-tight line-clamp-2", children: item.product.name }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground mt-0.5", children: item.product.unit }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[14px] font-black text-foreground mt-1", children: formatPrice(item.product.price) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-end gap-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "button",
                {
                  type: "button",
                  "data-ocid": `cart.delete_button.${idx + 1}`,
                  className: "text-muted-foreground hover:text-destructive transition-colors",
                  onClick: () => removeItem(item.product.id),
                  "aria-label": "Remove item",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(Trash2, { className: "w-3.5 h-3.5" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center border border-border rounded-lg overflow-hidden h-8 bg-card", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `cart.minus_button.${idx + 1}`,
                    className: "w-8 h-full flex items-center justify-center text-foreground hover:bg-muted transition-colors",
                    onClick: () => item.quantity === 1 ? removeItem(item.product.id) : updateQuantity(
                      item.product.id,
                      item.quantity - 1
                    ),
                    "aria-label": "Decrease quantity",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3 h-3" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "w-7 h-full flex items-center justify-center text-[13px] font-bold border-x border-border bg-accent/10 text-accent-foreground", children: item.quantity }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "button",
                  {
                    type: "button",
                    "data-ocid": `cart.plus_button.${idx + 1}`,
                    className: "w-8 h-full flex items-center justify-center text-foreground hover:bg-muted transition-colors",
                    onClick: () => updateQuantity(item.product.id, item.quantity + 1),
                    "aria-label": "Increase quantity",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3 h-3" })
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-bold text-muted-foreground", children: formatPrice(
                Number(item.product.price) * item.quantity
              ) })
            ] })
          ]
        },
        item.product.id.toString()
      )) }) }),
      !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          "data-ocid": "cart.auth_prompt",
          className: "mx-4 mb-3 p-3.5 rounded-xl bg-primary/8 border border-primary/20 flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl", children: "🔐" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-bold text-foreground", children: "Login to checkout" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: "Your cart is saved. Login to place your order." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                "data-ocid": "cart.login_prompt_button",
                onClick: login,
                className: "text-[12px] font-black text-primary whitespace-nowrap hover:underline",
                children: "Login →"
              }
            )
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mx-4 rounded-2xl bg-card border border-border p-4 mt-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-foreground mb-3", children: "Bill Summary" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              "Items (",
              totalItems,
              ")"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold", children: formatPrice(totalPrice) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Delivery fee" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary", children: "FREE" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-sm", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Platform fee" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-bold text-primary", children: "FREE" })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Separator, { className: "my-3" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between font-black text-[15px] mb-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Grand Total" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground", children: formatPrice(totalPrice) })
        ] }),
        isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "cart.checkout_button",
            className: "w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-black text-base rounded-xl shadow-sm",
            onClick: () => navigate({ to: "/checkout" }),
            children: "Proceed to Checkout →"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            "data-ocid": "cart.login_button",
            className: "w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-black text-base rounded-xl shadow-sm",
            onClick: login,
            children: "Login to Checkout →"
          }
        )
      ] })
    ] })
  ] }) });
}
export {
  Cart as default
};
