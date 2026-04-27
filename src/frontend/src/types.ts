// ─── Domain Types ───────────────────────────────────────────────────────────

export interface Category {
  id: bigint;
  name: string;
  description: string;
  imageUrl: string;
  sortOrder: bigint;
}

export interface Product {
  id: bigint;
  categoryId: bigint;
  name: string;
  description: string;
  price: bigint; // in paise (1/100 rupee)
  imageUrl: string;
  stock: bigint;
  unit: string; // e.g. "500g", "1kg", "1L"
  isAvailable: boolean;
}

export type OrderStatus =
  | { Pending: null }
  | { Confirmed: null }
  | { Delivered: null }
  | { Cancelled: null };

export interface OrderItem {
  productId: bigint;
  productName: string;
  quantity: bigint;
  unitPrice: bigint;
}

export interface Order {
  id: bigint;
  userId: string;
  items: OrderItem[];
  totalAmount: bigint;
  status: OrderStatus;
  createdAt: bigint;
  address: string;
}

// ─── Cart ───────────────────────────────────────────────────────────────────

export interface CartItem {
  product: Product;
  quantity: number;
}

// ─── Helpers ────────────────────────────────────────────────────────────────

export function formatPrice(paise: bigint | number): string {
  const amount = typeof paise === "bigint" ? Number(paise) : paise;
  return `₹${(amount / 100).toFixed(0)}`;
}

export function getOrderStatusLabel(status: OrderStatus): string {
  if ("Pending" in status) return "Pending";
  if ("Confirmed" in status) return "Confirmed";
  if ("Delivered" in status) return "Delivered";
  if ("Cancelled" in status) return "Cancelled";
  return "Unknown";
}
