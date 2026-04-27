import { c as createLucideIcon, B as Button } from "./use-auth-DgO0tfHQ.js";
import { j as jsxRuntimeExports, L as Link } from "./index-BmMKUfJf.js";
import { B as Badge, f as formatPrice } from "./types-C0xjmAWL.js";
import { d as useCartStore } from "./Layout-BNiP0AGu.js";
import { P as Plus } from "./plus-saseRjvE.js";
import { M as Minus } from "./index-D5kdKcKH.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode);
function ProductCard({ product, index = 0 }) {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const cartItem = items.find((i) => i.product.id === product.id);
  const qty = (cartItem == null ? void 0 : cartItem.quantity) ?? 0;
  const outOfStock = !product.isAvailable || Number(product.stock) === 0;
  const ocidBase = `product.item.${index + 1}`;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      "data-ocid": ocidBase,
      className: "bg-card rounded-lg border border-border flex flex-col overflow-hidden transition-smooth hover:shadow-md",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/product/$id", params: { id: product.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative bg-muted aspect-[4/3] overflow-hidden", children: [
          product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: product.imageUrl,
              alt: product.name,
              className: "w-full h-full object-cover transition-smooth hover:scale-105",
              loading: "lazy"
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-muted-foreground text-3xl", children: "🛒" }),
          outOfStock && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-background/70 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "text-[10px]", children: "Out of Stock" }) }),
          !outOfStock && Number(product.stock) <= 5 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "absolute top-1.5 left-1.5 text-[9px] bg-destructive text-destructive-foreground px-1.5", children: [
            "Only ",
            Number(product.stock),
            " left"
          ] })
        ] }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-2 gap-0.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Link, { to: "/product/$id", params: { id: product.id.toString() }, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground font-medium leading-tight", children: product.unit }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] font-semibold text-foreground leading-tight line-clamp-2 mt-0.5", children: product.name }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[15px] font-black text-foreground mt-1", children: formatPrice(product.price) })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mt-auto pt-1.5", children: qty === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              "data-ocid": `${ocidBase}.add_button`,
              size: "sm",
              className: "w-full h-8 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-[13px] gap-1 rounded-md",
              disabled: outOfStock,
              onClick: () => addItem(product),
              children: [
                "Add ",
                /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 stroke-[3]" })
              ]
            }
          ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "div",
            {
              className: "flex items-center justify-between bg-accent rounded-md h-8",
              "data-ocid": `${ocidBase}.qty_control`,
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    "data-ocid": `${ocidBase}.minus_button`,
                    size: "icon",
                    variant: "ghost",
                    className: "h-8 w-8 rounded-md hover:bg-accent/70 text-accent-foreground",
                    onClick: () => qty === 1 ? removeItem(product.id) : updateQuantity(product.id, qty - 1),
                    "aria-label": "Decrease quantity",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Minus, { className: "w-3.5 h-3.5 stroke-[3]" })
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    "data-ocid": `${ocidBase}.qty_display`,
                    className: "text-[14px] font-black text-accent-foreground min-w-[20px] text-center",
                    children: qty
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  Button,
                  {
                    "data-ocid": `${ocidBase}.plus_button`,
                    size: "icon",
                    variant: "ghost",
                    className: "h-8 w-8 rounded-md hover:bg-accent/70 text-accent-foreground",
                    onClick: () => updateQuantity(product.id, qty + 1),
                    disabled: Number(product.stock) !== 0 && qty >= Number(product.stock),
                    "aria-label": "Increase quantity",
                    children: /* @__PURE__ */ jsxRuntimeExports.jsx(Plus, { className: "w-3.5 h-3.5 stroke-[3]" })
                  }
                )
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
export {
  ProductCard as P,
  Search as S
};
