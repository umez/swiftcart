import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Layout } from "../components/Layout";
import { useProduct } from "../hooks/use-backend";
import { useCartStore } from "../store/cart";
import { formatPrice } from "../types";

export default function ProductDetail() {
  const { id } = useParams({ from: "/product/$id" });
  const productId = BigInt(id);
  const { data: product, isLoading } = useProduct(productId);

  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const cartItem = items.find((i) => i.product.id === productId);
  const qty = cartItem?.quantity ?? 0;
  const outOfStock = product
    ? !product.isAvailable || Number(product.stock) === 0
    : false;

  return (
    <Layout>
      <div data-ocid="product_detail.page">
        {/* Back button */}
        <div className="px-3 pt-3">
          <Link to="/" data-ocid="product_detail.back_link">
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 -ml-2 text-muted-foreground"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          </Link>
        </div>

        {isLoading ? (
          <div className="p-4 space-y-3">
            <Skeleton className="h-64 w-full rounded-xl" />
            <Skeleton className="h-6 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-10 w-full rounded-lg" />
          </div>
        ) : !product ? (
          <div
            data-ocid="product_detail.empty_state"
            className="flex flex-col items-center justify-center min-h-[50vh] gap-4 text-center px-6"
          >
            <ShoppingBag className="w-14 h-14 text-muted-foreground" />
            <p className="font-bold text-foreground">Product not found</p>
            <Link to="/">
              <Button
                data-ocid="product_detail.home_button"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold"
              >
                Back to Home
              </Button>
            </Link>
          </div>
        ) : (
          <div className="px-4 pb-8 space-y-4">
            {/* Image */}
            <div className="w-full aspect-square rounded-xl bg-muted overflow-hidden border border-border">
              {product.imageUrl ? (
                <img
                  src={product.imageUrl}
                  alt={product.name}
                  className="w-full h-full object-contain p-4"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-6xl">
                  🛒
                </div>
              )}
            </div>

            {/* Info */}
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-xs text-muted-foreground">
                    {product.unit}
                  </p>
                  <h1 className="text-lg font-black text-foreground mt-0.5 leading-tight">
                    {product.name}
                  </h1>
                </div>
                {outOfStock ? (
                  <Badge variant="destructive" className="flex-shrink-0">
                    Out of Stock
                  </Badge>
                ) : Number(product.stock) <= 5 ? (
                  <Badge className="bg-destructive text-destructive-foreground flex-shrink-0">
                    Only {Number(product.stock)} left
                  </Badge>
                ) : null}
              </div>
              <p className="text-2xl font-black text-foreground mt-2">
                {formatPrice(product.price)}
              </p>
              {product.description && (
                <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                  {product.description}
                </p>
              )}
            </div>

            {/* Add to cart */}
            {qty === 0 ? (
              <Button
                data-ocid="product_detail.add_button"
                className="w-full h-12 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-base"
                disabled={outOfStock}
                onClick={() => addItem(product)}
              >
                Add to Cart
              </Button>
            ) : (
              <div
                data-ocid="product_detail.qty_control"
                className="flex items-center justify-between bg-accent rounded-lg h-12 px-2"
              >
                <Button
                  data-ocid="product_detail.minus_button"
                  size="icon"
                  variant="ghost"
                  className="h-10 w-10 text-accent-foreground hover:bg-accent/70"
                  onClick={() =>
                    qty === 1
                      ? removeItem(product.id)
                      : updateQuantity(product.id, qty - 1)
                  }
                  aria-label="Decrease quantity"
                >
                  −
                </Button>
                <span className="text-xl font-black text-accent-foreground">
                  {qty}
                </span>
                <Button
                  data-ocid="product_detail.plus_button"
                  size="icon"
                  variant="ghost"
                  className="h-10 w-10 text-accent-foreground hover:bg-accent/70"
                  onClick={() => updateQuantity(product.id, qty + 1)}
                  aria-label="Increase quantity"
                >
                  +
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}
