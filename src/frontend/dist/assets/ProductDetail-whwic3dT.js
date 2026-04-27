import { f as useParams, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-BmMKUfJf.js";
import { B as Badge, f as formatPrice } from "./types-C0xjmAWL.js";
import { c as createLucideIcon, B as Button } from "./use-auth-DgO0tfHQ.js";
import { t as useProduct, d as useCartStore, L as Layout } from "./Layout-BNiP0AGu.js";
import { S as ShoppingBag } from "./shopping-bag-C1BihidC.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode);
function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const productId = BigInt(id);
  const { data: product, isLoading } = useProduct(productId);
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const cartItem = items.find((i) => i.product.id === productId);
  const qty = (cartItem == null ? void 0 : cartItem.quantity) ?? 0;
  const outOfStock = product ? !product.isAvailable || Number(product.stock) === 0 : false;
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "product_detail.page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", "data-ocid": "product_detail.back_link", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      Button,
      {
        variant: "ghost",
        size: "sm",
        className: "gap-1.5 -ml-2 text-muted-foreground",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "w-4 h-4" }),
          "Back"
        ]
      }
    ) }) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-4 space-y-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64 w-full rounded-xl" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-2/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full rounded-lg" })
    ] }) : !product ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "product_detail.empty_state",
        className: "flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center px-6",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "w-14 h-14 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "Product not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              "data-ocid": "product_detail.home_button",
              className: "bg-accent text-accent-foreground hover:bg-accent/90 font-bold",
              children: "Back to Home"
            }
          ) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pb-8 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full aspect-square rounded-xl bg-muted overflow-hidden border border-border", children: product.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: product.imageUrl,
          alt: product.name,
          className: "w-full h-full object-contain p-4"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-full h-full flex items-center justify-center text-6xl", children: "🛒" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: product.unit }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-lg font-black text-foreground mt-0.5 leading-tight", children: product.name })
          ] }),
          outOfStock ? /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "destructive", className: "flex-shrink-0", children: "Out of Stock" }) : Number(product.stock) <= 5 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "bg-destructive text-destructive-foreground flex-shrink-0", children: [
            "Only ",
            Number(product.stock),
            " left"
          ] }) : null
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-black text-foreground mt-2", children: formatPrice(product.price) }),
        product.description && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-2 leading-relaxed", children: product.description })
      ] }),
      qty === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
        Button,
        {
          "data-ocid": "product_detail.add_button",
          className: "w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-base",
          disabled: outOfStock,
          onClick: () => addItem(product),
          children: "Add to Cart"
        }
      ) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          "data-ocid": "product_detail.qty_control",
          className: "flex items-center justify-between bg-accent rounded-lg h-12 px-2",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "product_detail.minus_button",
                size: "icon",
                variant: "ghost",
                className: "h-10 w-10 text-accent-foreground hover:bg-accent/70",
                onClick: () => qty === 1 ? removeItem(product.id) : updateQuantity(product.id, qty - 1),
                "aria-label": "Decrease quantity",
                children: "−"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xl font-black text-accent-foreground", children: qty }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                "data-ocid": "product_detail.plus_button",
                size: "icon",
                variant: "ghost",
                className: "h-10 w-10 text-accent-foreground hover:bg-accent/70",
                onClick: () => updateQuantity(product.id, qty + 1),
                "aria-label": "Increase quantity",
                children: "+"
              }
            )
          ]
        }
      )
    ] })
  ] }) });
}
export {
  ProductDetail as default
};
