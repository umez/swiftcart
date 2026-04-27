import { r as reactExports, j as jsxRuntimeExports, S as Skeleton } from "./index-BmMKUfJf.js";
import { I as Input } from "./input-DE1NtynP.js";
import { a as useCategories, L as Layout, u as useSearchProducts, c as useProductsByCategory } from "./Layout-BNiP0AGu.js";
import { S as Search, P as ProductCard } from "./ProductCard-bWK_If9W.js";
import { X } from "./x-DCGrja_I.js";
import { A as AnimatePresence } from "./index-D5kdKcKH.js";
import { m as motion } from "./proxy-C7wj8ITe.js";
import "./use-auth-DgO0tfHQ.js";
import "./types-C0xjmAWL.js";
import "./plus-saseRjvE.js";
const EMOJI_MAP = {
  "fresh fruits": "🍎",
  fruits: "🍎",
  vegetables: "🥦",
  "dairy & eggs": "🥛",
  dairy: "🥛",
  "snacks & drinks": "🍟",
  snacks: "🍟",
  beverages: "🧃",
  drinks: "🧃",
  bakery: "🍞",
  "meat & fish": "🥩",
  meat: "🥩",
  household: "🧹",
  "personal care": "🧴",
  frozen: "🧊",
  staples: "🌾",
  breakfast: "🥣"
};
function getEmoji(name) {
  return EMOJI_MAP[name.toLowerCase()] ?? "🛒";
}
function CategoryChip({
  category,
  isSelected,
  index,
  onSelect
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.button,
    {
      type: "button",
      "data-ocid": `categories.category_item.${index + 1}`,
      onClick: () => onSelect(category),
      whileTap: { scale: 0.93 },
      "aria-pressed": isSelected,
      className: [
        "flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-smooth cursor-pointer select-none w-full",
        isSelected ? "bg-primary/10 border-primary ring-1 ring-primary/40" : "bg-card border-border hover:border-primary/30 hover:bg-muted/60"
      ].join(" "),
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: [
              "w-12 h-12 rounded-xl flex items-center justify-center text-2xl overflow-hidden flex-shrink-0",
              isSelected ? "bg-primary/20" : "bg-muted"
            ].join(" "),
            children: category.imageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: category.imageUrl,
                alt: category.name,
                className: "w-full h-full object-cover",
                loading: "lazy"
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: getEmoji(category.name) })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: [
              "text-[10px] font-semibold leading-tight text-center line-clamp-2 w-full",
              isSelected ? "text-primary" : "text-foreground"
            ].join(" "),
            children: category.name
          }
        )
      ]
    }
  );
}
function ProductsPanel({
  categoryId,
  categoryName,
  onClose
}) {
  const { data: products = [], isLoading } = useProductsByCategory(categoryId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.section,
    {
      "data-ocid": "categories.products_section",
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: 6 },
      transition: { duration: 0.18 },
      className: "bg-muted/30 border-t border-border",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-3 pt-3 pb-2 flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[15px] font-black text-foreground", children: categoryName }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              "data-ocid": "categories.products_close_button",
              onClick: onClose,
              className: "text-muted-foreground hover:text-foreground transition-colors p-1 -mr-1 rounded-full",
              "aria-label": "Close category",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
            }
          )
        ] }),
        isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            "data-ocid": "categories.products.loading_state",
            className: "grid grid-cols-2 gap-2.5 px-3 pb-4",
            children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 rounded-lg" }, i))
          }
        ) : products.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            "data-ocid": "categories.products.empty_state",
            className: "flex flex-col items-center justify-center py-12 text-center px-3",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-3", children: "📦" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "No products yet" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-sm text-muted-foreground mt-1", children: [
                "Nothing in ",
                categoryName,
                " right now"
              ] })
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            className: "grid grid-cols-2 gap-2.5 px-3 pb-4",
            initial: "hidden",
            animate: "visible",
            variants: { visible: { transition: { staggerChildren: 0.06 } } },
            children: products.map((product, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              motion.div,
              {
                variants: {
                  hidden: { opacity: 0, y: 14 },
                  visible: { opacity: 1, y: 0 }
                },
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: idx })
              },
              product.id.toString()
            ))
          },
          categoryId.toString()
        )
      ]
    },
    categoryId.toString()
  );
}
function SearchResults({ query }) {
  const { data: products = [], isLoading } = useSearchProducts(query);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        "data-ocid": "categories.search.loading_state",
        className: "grid grid-cols-2 gap-2.5 px-3 pb-4",
        children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-52 rounded-lg" }, i))
      }
    );
  }
  if (products.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "categories.search.empty_state",
        className: "flex flex-col items-center justify-center py-14 text-center px-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-5xl mb-3", children: "🔍" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground", children: "No results found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-1", children: "Try a different keyword" })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      className: "grid grid-cols-2 gap-2.5 px-3 pb-4",
      initial: "hidden",
      animate: "visible",
      variants: { visible: { transition: { staggerChildren: 0.06 } } },
      children: products.map((product, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        motion.div,
        {
          variants: {
            hidden: { opacity: 0, y: 14 },
            visible: { opacity: 1, y: 0 }
          },
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(ProductCard, { product, index: idx })
        },
        product.id.toString()
      ))
    },
    query
  );
}
function Categories() {
  const [search, setSearch] = reactExports.useState("");
  const [selectedCategory, setSelectedCategory] = reactExports.useState(
    null
  );
  const { data: categories = [], isLoading: loadingCategories } = useCategories();
  const filteredCategories = reactExports.useMemo(() => {
    if (!search.trim()) return categories;
    const q = search.toLowerCase();
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [categories, search]);
  const isSearching = search.trim().length > 0;
  function handleCategorySelect(cat) {
    setSelectedCategory((prev) => (prev == null ? void 0 : prev.id) === cat.id ? null : cat);
  }
  function clearSearch() {
    setSearch("");
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Layout, { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": "categories.page", className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-3 pb-2 bg-card sticky top-14 z-30 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { className: "absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Input,
        {
          "data-ocid": "categories.search_input",
          placeholder: "Search categories or products...",
          className: "pl-9 pr-9 h-10 bg-muted border-0 focus-visible:ring-accent text-sm",
          value: search,
          onChange: (e) => setSearch(e.target.value)
        }
      ),
      search && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          "data-ocid": "categories.search_clear_button",
          onClick: clearSearch,
          className: "absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors",
          "aria-label": "Clear search",
          children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { className: "w-4 h-4" })
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { mode: "wait", children: isSearching ? (
      /* Search mode */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.15 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-3 pt-3 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[13px] text-muted-foreground", children: [
              "Results for",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-foreground", children: [
                '"',
                search,
                '"'
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(SearchResults, { query: search })
          ]
        },
        "search"
      )
    ) : (
      /* Browse mode */
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          exit: { opacity: 0 },
          transition: { duration: 0.15 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "px-3 pt-3 pb-2 bg-background", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-[13px] font-black text-muted-foreground mb-2.5 uppercase tracking-widest", children: "Shop by Category" }),
              loadingCategories ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  "data-ocid": "categories.loading_state",
                  className: "grid grid-cols-4 gap-2",
                  children: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-[88px] rounded-xl" }, i))
                }
              ) : filteredCategories.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  "data-ocid": "categories.empty_state",
                  className: "flex flex-col items-center justify-center py-10 text-center",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl mb-2", children: "🗂️" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-bold text-foreground text-sm", children: "No categories found" })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                motion.div,
                {
                  className: "grid grid-cols-4 gap-2",
                  initial: "hidden",
                  animate: "visible",
                  variants: {
                    visible: { transition: { staggerChildren: 0.04 } }
                  },
                  children: filteredCategories.map((cat, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                    motion.div,
                    {
                      variants: {
                        hidden: { opacity: 0, scale: 0.88 },
                        visible: { opacity: 1, scale: 1 }
                      },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                        CategoryChip,
                        {
                          category: cat,
                          isSelected: (selectedCategory == null ? void 0 : selectedCategory.id) === cat.id,
                          index: idx,
                          onSelect: handleCategorySelect
                        }
                      )
                    },
                    cat.id.toString()
                  ))
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: selectedCategory ? /* @__PURE__ */ jsxRuntimeExports.jsx(
              ProductsPanel,
              {
                categoryId: selectedCategory.id,
                categoryName: selectedCategory.name,
                onClose: () => setSelectedCategory(null)
              },
              selectedCategory.id.toString()
            ) : !loadingCategories && filteredCategories.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              motion.div,
              {
                initial: { opacity: 0 },
                animate: { opacity: 1 },
                exit: { opacity: 0 },
                className: "flex flex-col items-center justify-center py-10 text-center px-4",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-4xl mb-2", children: "👆" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Tap a category to browse" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1", children: "Or search for any product above" })
                ]
              },
              "hint"
            ) })
          ]
        },
        "browse"
      )
    ) })
  ] }) });
}
export {
  Categories as default
};
