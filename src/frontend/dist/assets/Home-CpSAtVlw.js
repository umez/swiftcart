import { r as reactExports, j as jsxRuntimeExports, L as Link, S as Skeleton } from "./index-BmMKUfJf.js";
import { L as Layout, u as useSearchProducts, a as useCategories, b as useProducts } from "./Layout-BNiP0AGu.js";
import { S as Search, P as ProductCard } from "./ProductCard-bWK_If9W.js";
import { A as AnimatePresence } from "./index-D5kdKcKH.js";
import { m as motion } from "./proxy-C7wj8ITe.js";
import { X } from "./x-DCGrja_I.js";
import { Z as Zap } from "./zap-iVOSMkAE.js";
import { c as createLucideIcon } from "./use-auth-DgO0tfHQ.js";
import { T as Tag } from "./tag-BgErsebP.js";
import "./types-C0xjmAWL.js";
import "./plus-saseRjvE.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2", key: "wrbu53" }],
  ["path", { d: "M15 18H9", key: "1lyqi6" }],
  [
    "path",
    {
      d: "M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14",
      key: "lysw3i"
    }
  ],
  ["circle", { cx: "17", cy: "18", r: "2", key: "332jqn" }],
  ["circle", { cx: "7", cy: "18", r: "2", key: "19iecd" }]
];
const Truck = createLucideIcon("truck", __iconNode);
function CategorySkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center gap-1.5 min-w-[72px]", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "w-14 h-14 rounded-xl" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-12 rounded" })
  ] });
}
function ProductSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card rounded-lg border border-border overflow-hidden", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "aspect-[4/3] w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-2 space-y-1.5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-1/2" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-1/3" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-full rounded-md mt-2" })
    ] })
  ] });
}
const CATEGORY_EMOJIS = {
  fruit: "🍎",
  vegetable: "🥦",
  dairy: "🥛",
  snack: "🍿",
  drink: "🧃",
  bakery: "🍞",
  meat: "🥩",
  seafood: "🐟",
  frozen: "🧊",
  clean: "🧹",
  personal: "🧴",
  baby: "🍼",
  pet: "🐾"
};
function getCategoryEmoji(name) {
  const lower = name.toLowerCase();
  for (const [key, emoji] of Object.entries(CATEGORY_EMOJIS)) {
    if (lower.includes(key)) return emoji;
  }
  return "🛒";
}
function CategoryStrip({ categories, loading }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      "data-ocid": "home.categories_section",
      className: "bg-card border-b border-border",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 pt-3 pb-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-sm font-bold text-foreground mb-3", children: "Categories" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "flex gap-3 overflow-x-auto pb-1 -mx-1 px-1",
            style: { scrollbarWidth: "none" },
            children: loading ? ["c1", "c2", "c3", "c4", "c5"].map((k) => /* @__PURE__ */ jsxRuntimeExports.jsx(CategorySkeleton, {}, k)) : categories.map((cat, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                initial: { opacity: 0, y: 8 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: i * 0.06, duration: 0.3 },
                className: "flex-shrink-0",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Link,
                  {
                    to: "/categories",
                    "data-ocid": `home.category.item.${i + 1}`,
                    className: "flex flex-col items-center gap-1.5 w-[72px] group",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-xl bg-muted border border-border flex items-center justify-center text-2xl group-hover:border-accent transition-colors duration-200 overflow-hidden", children: cat.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "img",
                        {
                          src: cat.imageUrl,
                          alt: cat.name,
                          className: "w-full h-full object-cover",
                          loading: "lazy"
                        }
                      ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: getCategoryEmoji(cat.name) }) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] font-semibold text-foreground text-center leading-tight line-clamp-2 max-w-[68px]", children: cat.name })
                    ]
                  }
                )
              },
              cat.id.toString()
            ))
          }
        )
      ] })
    }
  );
}
function HeroBanner() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "section",
    {
      "data-ocid": "home.hero_banner",
      className: "mx-4 my-4 rounded-2xl overflow-hidden bg-secondary/60",
      children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-5 py-5 flex justify-between items-center", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[10px] font-bold uppercase tracking-widest text-foreground/50 mb-0.5", children: "Delivery in 10 minutes" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "h2",
            {
              className: "text-[24px] font-black leading-none text-foreground font-display mb-2",
              style: { letterSpacing: "-0.02em" },
              children: [
                "Swift",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Cart" })
              ]
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[12px] font-medium text-foreground/70 leading-snug max-w-[165px]", children: "Groceries delivered to your door, faster than ever." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 mt-3 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-bold text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "w-3 h-3 fill-foreground/80", "aria-hidden": "true" }),
              "10 min"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-bold text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Truck, { className: "w-3 h-3", "aria-hidden": "true" }),
              "Free delivery"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1 text-[10px] font-bold text-foreground/80", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-3 h-3", "aria-hidden": "true" }),
              "Best prices"
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: "text-7xl select-none ml-3 flex-shrink-0",
            "aria-hidden": "true",
            children: "🛒"
          }
        )
      ] })
    }
  );
}
function ProductGrid({
  products,
  loading,
  title,
  ocidPrefix
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { "data-ocid": `${ocidPrefix}.section`, className: "px-4 pb-4", children: [
    title && /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[15px] font-black text-foreground mb-3 font-display pt-4", children: title }),
    loading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: Array.from({ length: 6 }, (_, i) => `skel-${ocidPrefix}-${i}`).map(
      (k) => /* @__PURE__ */ jsxRuntimeExports.jsx(ProductSkeleton, {}, k)
    ) }) : products.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": `${ocidPrefix}.empty_state`,
        className: "flex flex-col items-center justify-center py-14 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-6xl mb-3", "aria-hidden": "true", children: "📦" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "No products yet" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 max-w-[200px]", children: "Products will appear here once added by the admin." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-3", children: products.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.96 },
        animate: { opacity: 1, scale: 1 },
        transition: { delay: i * 0.04, duration: 0.22 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: i })
      },
      product.id.toString()
    )) })
  ] });
}
function SearchResults({ query }) {
  const { data: results = [], isLoading } = useSearchProducts(query);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.18 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-3 pb-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] text-muted-foreground", children: isLoading ? "Searching…" : `${results.length} result${results.length !== 1 ? "s" : ""} for "${query}"` }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProductGrid,
          {
            products: results,
            loading: isLoading,
            title: "",
            ocidPrefix: "home.search"
          }
        )
      ]
    }
  );
}
function HomeContent() {
  const { data: categories = [], isLoading: catLoading } = useCategories();
  const { data: products = [], isLoading: prodLoading } = useProducts();
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: { duration: 0.18 },
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(HeroBanner, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(CategoryStrip, { categories, loading: catLoading }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          ProductGrid,
          {
            products,
            loading: prodLoading,
            title: "Trending Now",
            ocidPrefix: "home.featured"
          }
        )
      ]
    },
    "home-content"
  );
}
function Home() {
  const [query, setQuery] = reactExports.useState("");
  const [focused, setFocused] = reactExports.useState(false);
  const inputRef = reactExports.useRef(null);
  const clearSearch = reactExports.useCallback(() => {
    var _a;
    setQuery("");
    (_a = inputRef.current) == null ? void 0 : _a.focus();
  }, []);
  const showSearch = query.trim().length > 1;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(Layout, { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "home.search_bar",
        className: "sticky top-14 z-30 bg-card border-b border-border px-4 py-2.5",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: [
              "flex items-center gap-2.5 bg-muted rounded-xl px-3 h-10 transition-all duration-200",
              focused ? "ring-2 ring-accent" : ""
            ].join(" "),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Search,
                {
                  className: "w-4 h-4 text-muted-foreground flex-shrink-0",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  ref: inputRef,
                  "data-ocid": "home.search_input",
                  type: "search",
                  value: query,
                  onChange: (e) => setQuery(e.target.value),
                  onFocus: () => setFocused(true),
                  onBlur: () => setFocused(false),
                  placeholder: "Search for groceries, snacks, or brands...",
                  className: "flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none min-w-0",
                  autoComplete: "off",
                  autoCorrect: "off",
                  spellCheck: false,
                  "aria-label": "Search products"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: query.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.button,
                {
                  type: "button",
                  "data-ocid": "home.search_clear_button",
                  initial: { opacity: 0, scale: 0.7 },
                  animate: { opacity: 1, scale: 1 },
                  exit: { opacity: 0, scale: 0.7 },
                  transition: { duration: 0.13 },
                  onClick: clearSearch,
                  className: "w-5 h-5 rounded-full bg-muted-foreground/20 flex items-center justify-center flex-shrink-0 hover:bg-muted-foreground/30 transition-colors",
                  "aria-label": "Clear search",
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-3 h-3 text-muted-foreground" })
                }
              ) })
            ]
          }
        )
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { "data-ocid": "home.page", children: /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: showSearch ? /* @__PURE__ */ jsxRuntimeExports.jsx(SearchResults, { query: query.trim() }, "search") : /* @__PURE__ */ jsxRuntimeExports.jsx(HomeContent, {}, "home") }) })
  ] });
}
export {
  Home as default
};
