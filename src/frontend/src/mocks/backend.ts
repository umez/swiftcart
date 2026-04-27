import type { backendInterface, Category, Product, Cart, Order, UserRole, OrderStatus } from "../backend";
import { Principal } from "@icp-sdk/core/principal";

const mockPrincipal = Principal.anonymous();

const mockCategories: Category[] = [
  { id: BigInt(1), name: "Fresh Fruits", icon: "🍎" },
  { id: BigInt(2), name: "Vegetables", icon: "🥦" },
  { id: BigInt(3), name: "Dairy & Eggs", icon: "🥛" },
  { id: BigInt(4), name: "Snacks & Drinks", icon: "🍟" },
];

const mockProducts: Product[] = [
  { id: BigInt(1), categoryId: BigInt(1), name: "Aashirvaad Atta, 5kg", description: "Premium quality wheat flour", stock: BigInt(50), imageUrl: "https://via.placeholder.com/150", price: BigInt(249) },
  { id: BigInt(2), categoryId: BigInt(4), name: "Lays Classic, 90g", description: "Crispy potato chips", stock: BigInt(100), imageUrl: "https://via.placeholder.com/150", price: BigInt(30) },
  { id: BigInt(3), categoryId: BigInt(4), name: "Soda Peapers, 750ml", description: "Refreshing soda drink", stock: BigInt(80), imageUrl: "https://via.placeholder.com/150", price: BigInt(30) },
  { id: BigInt(4), categoryId: BigInt(4), name: "Uaris Classic, 100g", description: "Classic chips variety", stock: BigInt(60), imageUrl: "https://via.placeholder.com/150", price: BigInt(20) },
  { id: BigInt(5), categoryId: BigInt(4), name: "Purickat Soda, 1kg", description: "Bulk soda mix", stock: BigInt(40), imageUrl: "https://via.placeholder.com/150", price: BigInt(160) },
  { id: BigInt(6), categoryId: BigInt(4), name: "Macda Shek, 90g", description: "Cheese flavored snack", stock: BigInt(75), imageUrl: "https://via.placeholder.com/150", price: BigInt(30) },
];

const mockCart: Cart = {
  userId: mockPrincipal,
  items: [
    { productId: BigInt(1), quantity: BigInt(2) },
  ],
};

const mockOrder: Order = {
  id: BigInt(1),
  status: "placed" as unknown as OrderStatus,
  deliveryAddress: "123 Main St, Mumbai",
  total: BigInt(498),
  userId: mockPrincipal,
  createdAt: BigInt(Date.now()),
  items: [
    { productId: BigInt(1), productName: "Aashirvaad Atta, 5kg", quantity: BigInt(2), unitPrice: BigInt(249) },
  ],
};

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,
  addToCart: async () => undefined,
  assignCallerUserRole: async () => undefined,
  clearCart: async () => undefined,
  confirmOrder: async () => true,
  createCategory: async (name, icon) => ({ id: BigInt(Date.now()), name, icon }),
  createProduct: async (name, description, price, imageUrl, categoryId, stock) => ({
    id: BigInt(Date.now()), name, description, price, imageUrl, categoryId, stock
  }),
  deleteCategory: async () => true,
  deleteProduct: async () => true,
  getCallerUserRole: async () => "user" as unknown as UserRole,
  getCart: async () => mockCart,
  getCategory: async () => mockCategories[0],
  getOrder: async () => mockOrder,
  getProduct: async () => mockProducts[0],
  isCallerAdmin: async () => false,
  listAllOrders: async () => [mockOrder],
  listCategories: async () => mockCategories,
  listOrders: async () => [mockOrder],
  listProducts: async () => mockProducts,
  listProductsByCategory: async () => mockProducts.slice(0, 3),
  placeOrder: async () => mockOrder,
  removeFromCart: async () => undefined,
  searchProducts: async () => mockProducts,
  updateCartItem: async () => undefined,
  updateCategory: async () => true,
  updateProduct: async () => true,
  updateProductStock: async () => true,
};
