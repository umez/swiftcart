import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { Search, Tag, Truck, X, Zap } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useRef, useState } from "react";
import { Layout } from "../components/Layout";
import { ProductCard } from "../components/ProductCard";
import {
  useCategories,
  useProducts,
  useSearchProducts,
} from "../hooks/use-backend";
import type { Category, Product } from "../types";

// ─── Skeleton loaders ─────────────────────────────────────────────────────────

function CategorySkeleton() {
  return (
    <div className="flex flex-col items-center gap-1.5 min-w-[72px]">
      <Skeleton className="w-14 h-14 rounded-xl" />
      <Skeleton className="h-3 w-12 rounded" />
    </div>
  );
}

function ProductSkeleton() {
  return (
    <div className="bg-card rounded-lg border border-border overflow-hidden">
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-2 space-y-1.5">
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-5 w-1/3" />
        <Skeleton className="h-8 w-full rounded-md mt-2" />
      </div>
    </div>
  );
}

// ─── Category emoji map ───────────────────────────────────────────────────────

const CATEGORY_EMOJIS: Record<string, string> = {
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
  pet: "🐾",
};

function getCategoryEmoji(name: string): string {
  const lower = name.toLowerCase();
  for (const [key, emoji] of Object.entries(CATEGORY_EMOJIS)) {
    if (lower.includes(key)) return emoji;
  }
  return "🛒";
}

// ─── Category strip ───────────────────────────────────────────────────────────

interface CategoryStripProps {
  categories: Category[];
  loading: boolean;
}

function CategoryStrip({ categories, loading }: CategoryStripProps) {
  return (
    <section
      data-ocid="home.categories_section"
      className="bg-card border-b border-border"
    >
      <div className="px-4 pt-3 pb-4">
        <h2 className="text-sm font-bold text-foreground mb-3">Categories</h2>
        <div
          className="flex gap-3 overflow-x-auto pb-1 -mx-1 px-1"
          style={{ scrollbarWidth: "none" }}
        >
          {loading
            ? (["c1", "c2", "c3", "c4", "c5"] as const).map((k) => (
                <CategorySkeleton key={k} />
              ))
            : categories.map((cat, i) => (
                <motion.div
                  key={cat.id.toString()}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <Link
                    to="/categories"
                    data-ocid={`home.category.item.${i + 1}`}
                    className="flex flex-col items-center gap-1.5 w-[72px] group"
                  >
                    <div className="w-14 h-14 rounded-xl bg-muted border border-border flex items-center justify-center text-2xl group-hover:border-accent transition-colors duration-200 overflow-hidden">
                      {cat.imageUrl ? (
                        <img
                          src={cat.imageUrl}
                          alt={cat.name}
                          className="w-full h-full object-cover"
                          loading="lazy"
                        />
                      ) : (
                        <span aria-hidden="true">
                          {getCategoryEmoji(cat.name)}
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] font-semibold text-foreground text-center leading-tight line-clamp-2 max-w-[68px]">
                      {cat.name}
                    </span>
                  </Link>
                </motion.div>
              ))}
        </div>
      </div>
    </section>
  );
}

// ─── Hero banner ──────────────────────────────────────────────────────────────

function HeroBanner() {
  return (
    <section
      data-ocid="home.hero_banner"
      className="mx-4 my-4 rounded-2xl overflow-hidden bg-secondary/60"
    >
      <div className="px-5 py-5 flex justify-between items-center">
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/50 mb-0.5">
            Delivery in 10 minutes
          </p>
          <h2
            className="text-[24px] font-black leading-none text-foreground font-display mb-2"
            style={{ letterSpacing: "-0.02em" }}
          >
            Swift<span className="text-primary">Cart</span>
          </h2>
          <p className="text-[12px] font-medium text-foreground/70 leading-snug max-w-[165px]">
            Groceries delivered to your door, faster than ever.
          </p>
          <div className="flex items-center gap-3 mt-3 flex-wrap">
            <span className="flex items-center gap-1 text-[10px] font-bold text-foreground/80">
              <Zap className="w-3 h-3 fill-foreground/80" aria-hidden="true" />
              10 min
            </span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-foreground/80">
              <Truck className="w-3 h-3" aria-hidden="true" />
              Free delivery
            </span>
            <span className="flex items-center gap-1 text-[10px] font-bold text-foreground/80">
              <Tag className="w-3 h-3" aria-hidden="true" />
              Best prices
            </span>
          </div>
        </div>
        <div
          className="text-7xl select-none ml-3 flex-shrink-0"
          aria-hidden="true"
        >
          🛒
        </div>
      </div>
    </section>
  );
}

// ─── Product grid ─────────────────────────────────────────────────────────────

interface ProductGridProps {
  products: Product[];
  loading: boolean;
  title: string;
  ocidPrefix: string;
}

function ProductGrid({
  products,
  loading,
  title,
  ocidPrefix,
}: ProductGridProps) {
  return (
    <section data-ocid={`${ocidPrefix}.section`} className="px-4 pb-4">
      {title && (
        <h2 className="text-[15px] font-black text-foreground mb-3 font-display pt-4">
          {title}
        </h2>
      )}
      {loading ? (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Array.from({ length: 6 }, (_, i) => `skel-${ocidPrefix}-${i}`).map(
            (k) => (
              <ProductSkeleton key={k} />
            ),
          )}
        </div>
      ) : products.length === 0 ? (
        <div
          data-ocid={`${ocidPrefix}.empty_state`}
          className="flex flex-col items-center justify-center py-14 text-center"
        >
          <div className="text-6xl mb-3" aria-hidden="true">
            📦
          </div>
          <p className="text-sm font-semibold text-foreground">
            No products yet
          </p>
          <p className="text-xs text-muted-foreground mt-1 max-w-[200px]">
            Products will appear here once added by the admin.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {products.map((product, i) => (
            <motion.div
              key={product.id.toString()}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.04, duration: 0.22 }}
            >
              <ProductCard product={product} index={i} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}

// ─── Search results ───────────────────────────────────────────────────────────

function SearchResults({ query }: { query: string }) {
  const { data: results = [], isLoading } = useSearchProducts(query);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <div className="px-4 pt-3 pb-0">
        <p className="text-[11px] text-muted-foreground">
          {isLoading
            ? "Searching…"
            : `${results.length} result${results.length !== 1 ? "s" : ""} for "${query}"`}
        </p>
      </div>
      <ProductGrid
        products={results}
        loading={isLoading}
        title=""
        ocidPrefix="home.search"
      />
    </motion.div>
  );
}

// ─── Home content ─────────────────────────────────────────────────────────────

function HomeContent() {
  const { data: categories = [], isLoading: catLoading } = useCategories();
  const { data: products = [], isLoading: prodLoading } = useProducts();

  return (
    <motion.div
      key="home-content"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <HeroBanner />
      <CategoryStrip categories={categories} loading={catLoading} />
      <ProductGrid
        products={products}
        loading={prodLoading}
        title="Trending Now"
        ocidPrefix="home.featured"
      />
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Home() {
  const [query, setQuery] = useState("");
  const [focused, setFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const clearSearch = useCallback(() => {
    setQuery("");
    inputRef.current?.focus();
  }, []);

  const showSearch = query.trim().length > 1;

  return (
    <Layout>
      {/* ── Sticky search bar ── */}
      <div
        data-ocid="home.search_bar"
        className="sticky top-14 z-30 bg-card border-b border-border px-4 py-2.5"
      >
        <div
          className={[
            "flex items-center gap-2.5 bg-muted rounded-xl px-3 h-10 transition-all duration-200",
            focused ? "ring-2 ring-accent" : "",
          ].join(" ")}
        >
          <Search
            className="w-4 h-4 text-muted-foreground flex-shrink-0"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            data-ocid="home.search_input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder="Search for groceries, snacks, or brands..."
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none min-w-0"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label="Search products"
          />
          <AnimatePresence>
            {query.length > 0 && (
              <motion.button
                type="button"
                data-ocid="home.search_clear_button"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.13 }}
                onClick={clearSearch}
                className="w-5 h-5 rounded-full bg-muted-foreground/20 flex items-center justify-center flex-shrink-0 hover:bg-muted-foreground/30 transition-colors"
                aria-label="Clear search"
              >
                <X className="w-3 h-3 text-muted-foreground" />
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ── Page body ── */}
      <div data-ocid="home.page">
        <AnimatePresence mode="wait">
          {showSearch ? (
            <SearchResults key="search" query={query.trim()} />
          ) : (
            <HomeContent key="home" />
          )}
        </AnimatePresence>
      </div>
    </Layout>
  );
}
