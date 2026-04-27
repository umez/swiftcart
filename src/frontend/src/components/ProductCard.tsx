import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Minus, Plus } from "lucide-react";
import { useCartStore } from "../store/cart";
import type { Product } from "../types";
import { formatPrice } from "../types";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const items = useCartStore((s) => s.items);
  const addItem = useCartStore((s) => s.addItem);
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);

  const cartItem = items.find((i) => i.product.id === product.id);
  const qty = cartItem?.quantity ?? 0;
  const outOfStock = !product.isAvailable || Number(product.stock) === 0;

  const ocidBase = `product.item.${index + 1}`;

  return (
    <div
      data-ocid={ocidBase}
      className="bg-card rounded-lg border border-border flex flex-col overflow-hidden transition-smooth hover:shadow-md"
    >
      {/* Product image */}
      <Link to="/product/$id" params={{ id: product.id.toString() }}>
        <div className="relative bg-muted aspect-[4/3] overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="w-full h-full object-cover transition-smooth hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground text-3xl">
              🛒
            </div>
          )}
          {outOfStock && (
            <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
              <Badge variant="destructive" className="text-[10px]">
                Out of Stock
              </Badge>
            </div>
          )}
          {!outOfStock && Number(product.stock) <= 5 && (
            <Badge className="absolute top-1.5 left-1.5 text-[9px] bg-destructive text-destructive-foreground px-1.5">
              Only {Number(product.stock)} left
            </Badge>
          )}
        </div>
      </Link>

      {/* Info */}
      <div className="flex flex-col flex-1 p-2 gap-0.5">
        <Link to="/product/$id" params={{ id: product.id.toString() }}>
          <p className="text-[11px] text-muted-foreground font-medium leading-tight">
            {product.unit}
          </p>
          <p className="text-[13px] font-semibold text-foreground leading-tight line-clamp-2 mt-0.5">
            {product.name}
          </p>
          <p className="text-[15px] font-black text-foreground mt-1">
            {formatPrice(product.price)}
          </p>
        </Link>

        {/* Add to cart */}
        <div className="mt-auto pt-1.5">
          {qty === 0 ? (
            <Button
              data-ocid={`${ocidBase}.add_button`}
              size="sm"
              className="w-full h-8 bg-accent text-accent-foreground hover:bg-accent/90 font-bold text-[13px] gap-1 rounded-md"
              disabled={outOfStock}
              onClick={() => addItem(product)}
            >
              Add <Plus className="w-3.5 h-3.5 stroke-[3]" />
            </Button>
          ) : (
            <div
              className="flex items-center justify-between bg-accent rounded-md h-8"
              data-ocid={`${ocidBase}.qty_control`}
            >
              <Button
                data-ocid={`${ocidBase}.minus_button`}
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-md hover:bg-accent/70 text-accent-foreground"
                onClick={() =>
                  qty === 1
                    ? removeItem(product.id)
                    : updateQuantity(product.id, qty - 1)
                }
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5 stroke-[3]" />
              </Button>
              <span
                data-ocid={`${ocidBase}.qty_display`}
                className="text-[14px] font-black text-accent-foreground min-w-[20px] text-center"
              >
                {qty}
              </span>
              <Button
                data-ocid={`${ocidBase}.plus_button`}
                size="icon"
                variant="ghost"
                className="h-8 w-8 rounded-md hover:bg-accent/70 text-accent-foreground"
                onClick={() => updateQuantity(product.id, qty + 1)}
                disabled={
                  Number(product.stock) !== 0 && qty >= Number(product.stock)
                }
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5 stroke-[3]" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
