import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Search, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import {
  useCategories,
  useProductsByCategory,
  useSearchProducts,
} from "../hooks/use-backend";
import type { Category } from "../types";

// ─── Emoji fallback map ───────────────────────────────────────────────────────

const EMOJI_MAP: Record<string, string> = {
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
  breakfast: "🥣",
};

function getEmoji(name: string): string {
  return EMOJI_MAP[name.toLowerCase()] ?? "🛒";
}

// ─── Category chip ────────────────────────────────────────────────────────────

function CategoryChip({
  category,
  isSelected,
  index,
  onSelect,
}: {
  category: Category;
  isSelected: boolean;
  index: number;
  onSelect: (cat: Category) => void;
}) {
  return (
    <motion.button
      type="button"
      data-ocid={`categories.category_item.${index + 1}`}
      onClick={() => onSelect(category)}
      whileTap={{ scale: 0.93 }}
      aria-pressed={isSelected}
      className={[
        "flex flex-col items-center gap-1.5 p-2 rounded-xl border transition-smooth cursor-pointer select-none w-full",
        isSelected
          ? "bg-primary/10 border-primary ring-1 ring-primary/40"
          : "bg-card border-border hover:border-primary/30 hover:bg-muted/60",
      ].join(" ")}
    >
      <div
        className={[
          "w-12 h-12 rounded-xl flex items-center justify-center text-2xl overflow-hidden flex-shrink-0",
          isSelected ? "bg-primary/20" : "bg-muted",
        ].join(" ")}
      >
        {category.imageUrl ? (
          <img
            src={category.imageUrl}
            alt={category.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <span>{getEmoji(category.name)}</span>
        )}
      </div>
      <span
        className={[
          "text-[10px] font-semibold leading-tight text-center line-clamp-2 w-full",
          isSelected ? "text-primary" : "text-foreground",
        ].join(" ")}
      >
        {category.name}
      </span>
    </motion.button>
  );
}

// ─── Products panel (per category) ───────────────────────────────────────────

function ProductsPanel({
  categoryId,
  categoryName,
  onClose,
}: {
  categoryId: bigint;
  categoryName: string;
  onClose: () => void;
}) {
  const { data: products = [], isLoading } = useProductsByCategory(categoryId);

  return (
    <motion.section
      key={categoryId.toString()}
      data-ocid="categories.products_section"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.18 }}
      className="bg-muted/30 border-t border-border"
    >
      {/* Section header */}
      <div className="px-3 pt-3 pb-2 flex items-center justify-between">
        <h2 className="text-[15px] font-black text-foreground">
          {categoryName}
        </h2>
        <button
          type="button"
          data-ocid="categories.products_close_button"
          onClick={onClose}
          className="text-muted-foreground hover:text-foreground transition-colors p-1 -mr-1 rounded-full"
          aria-label="Close category"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {isLoading ? (
        <div
          data-ocid="categories.products.loading_state"
          className="grid grid-cols-2 gap-2.5 px-3 pb-4"
        >
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-52 rounded-lg" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div
          data-ocid="categories.products.empty_state"
          className="flex flex-col items-center justify-center py-12 text-center px-3"
        >
          <span className="text-5xl mb-3">📦</span>
          <p className="font-bold text-foreground">No products yet</p>
          <p className="text-sm text-muted-foreground mt-1">
            Nothing in {categoryName} right now
          </p>
        </div>
      ) : (
        <motion.div
          key={categoryId.toString()}
          className="grid grid-cols-2 gap-2.5 px-3 pb-4"
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
        >
          {products.map((product, idx) => (
            <motion.div
              key={product.id.toString()}
              variants={{
                hidden: { opacity: 0, y: 14 },
                visible: { opacity: 1, y: 0 },
              }}
            >
              <ProductCard product={product} index={idx} />
            </motion.div>
          ))}
        </motion.div>
      )}
    </motion.section>
  );
}

// ─── Search results ───────────────────────────────────────────────────────────

function SearchResults({ query }: { query: string }) {
  const { data: products = [], isLoading } = useSearchProducts(query);

  if (isLoading) {
    return (
      <div
        data-ocid="categories.search.loading_state"
        className="grid grid-cols-2 gap-2.5 px-3 pb-4"
      >
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-52 rounded-lg" />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div
        data-ocid="categories.search.empty_state"
        className="flex flex-col items-center justify-center py-14 text-center px-3"
      >
        <span className="text-5xl mb-3">🔍</span>
        <p className="font-bold text-foreground">No results found</p>
        <p className="text-sm text-muted-foreground mt-1">
          Try a different keyword
        </p>
      </div>
    );
  }

  return (
    <motion.div
      key={query}
      className="grid grid-cols-2 gap-2.5 px-3 pb-4"
      initial="hidden"
      animate="visible"
      variants={{ visible: { transition: { staggerChildren: 0.06 } } }}
    >
      {products.map((product, idx) => (
        <motion.div
          key={product.id.toString()}
          variants={{
            hidden: { opacity: 0, y: 14 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <ProductCard product={product} index={idx} />
        </motion.div>
      ))}
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Categories() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null,
  );

  const { data: categories = [], isLoading: loadingCategories } =
    useCategories();

  const filteredCategories = useMemo(() => {
    if (!search.trim()) return categories;
    const q = search.toLowerCase();
    return categories.filter((c) => c.name.toLowerCase().includes(q));
  }, [categories, search]);

  const isSearching = search.trim().length > 0;

  function handleCategorySelect(cat: Category) {
    setSelectedCategory((prev) => (prev?.id === cat.id ? null : cat));
  }

  function clearSearch() {
    setSearch("");
  }

  return (
    <Layout>
      <div data-ocid="categories.page" className="flex flex-col">
        {/* ── Sticky search bar ── */}
        <div className="px-3 pt-3 pb-2 bg-card sticky top-14 z-30 border-b border-border">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              data-ocid="categories.search_input"
              placeholder="Search categories or products..."
              className="pl-9 pr-9 h-10 bg-muted border-0 focus-visible:ring-accent text-sm"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            {search && (
              <button
                type="button"
                data-ocid="categories.search_clear_button"
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* ── Content area ── */}
        <AnimatePresence mode="wait">
          {isSearching ? (
            /* Search mode */
            <motion.div
              key="search"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <div className="px-3 pt-3 pb-2">
                <p className="text-[13px] text-muted-foreground">
                  Results for{" "}
                  <span className="font-semibold text-foreground">
                    "{search}"
                  </span>
                </p>
              </div>
              <SearchResults query={search} />
            </motion.div>
          ) : (
            /* Browse mode */
            <motion.div
              key="browse"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              {/* Categories grid */}
              <section className="px-3 pt-3 pb-2 bg-background">
                <h2 className="text-[13px] font-black text-muted-foreground mb-2.5 uppercase tracking-widest">
                  Shop by Category
                </h2>

                {loadingCategories ? (
                  <div
                    data-ocid="categories.loading_state"
                    className="grid grid-cols-4 gap-2"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                      <Skeleton key={i} className="h-[88px] rounded-xl" />
                    ))}
                  </div>
                ) : filteredCategories.length === 0 ? (
                  <div
                    data-ocid="categories.empty_state"
                    className="flex flex-col items-center justify-center py-10 text-center"
                  >
                    <span className="text-4xl mb-2">🗂️</span>
                    <p className="font-bold text-foreground text-sm">
                      No categories found
                    </p>
                  </div>
                ) : (
                  <motion.div
                    className="grid grid-cols-4 gap-2"
                    initial="hidden"
                    animate="visible"
                    variants={{
                      visible: { transition: { staggerChildren: 0.04 } },
                    }}
                  >
                    {filteredCategories.map((cat, idx) => (
                      <motion.div
                        key={cat.id.toString()}
                        variants={{
                          hidden: { opacity: 0, scale: 0.88 },
                          visible: { opacity: 1, scale: 1 },
                        }}
                      >
                        <CategoryChip
                          category={cat}
                          isSelected={selectedCategory?.id === cat.id}
                          index={idx}
                          onSelect={handleCategorySelect}
                        />
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </section>

              {/* Expanded products or CTA hint */}
              <AnimatePresence>
                {selectedCategory ? (
                  <ProductsPanel
                    key={selectedCategory.id.toString()}
                    categoryId={selectedCategory.id}
                    categoryName={selectedCategory.name}
                    onClose={() => setSelectedCategory(null)}
                  />
                ) : (
                  !loadingCategories &&
                  filteredCategories.length > 0 && (
                    <motion.div
                      key="hint"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-10 text-center px-4"
                    >
                      <span className="text-4xl mb-2">👆</span>
                      <p className="font-semibold text-foreground text-sm">
                        Tap a category to browse
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Or search for any product above
                      </p>
                    </motion.div>
                  )
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
