import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Category {
    id: CategoryId;
    icon: string;
    name: string;
}
export type UserId = Principal;
export type Timestamp = bigint;
export interface OrderItem {
    productId: ProductId;
    productName: string;
    quantity: bigint;
    unitPrice: bigint;
}
export type CategoryId = bigint;
export type ProductId = bigint;
export interface CartItem {
    productId: ProductId;
    quantity: bigint;
}
export interface Cart {
    userId: UserId;
    items: Array<CartItem>;
}
export interface Order {
    id: OrderId;
    status: OrderStatus;
    deliveryAddress: string;
    total: bigint;
    userId: UserId;
    createdAt: Timestamp;
    items: Array<OrderItem>;
}
export interface Product {
    id: ProductId;
    categoryId: CategoryId;
    name: string;
    description: string;
    stock: bigint;
    imageUrl: string;
    price: bigint;
}
export type OrderId = bigint;
export enum OrderStatus {
    placed = "placed",
    confirmed = "confirmed"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addToCart(productId: ProductId, quantity: bigint): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearCart(): Promise<void>;
    confirmOrder(id: OrderId): Promise<boolean>;
    createCategory(name: string, icon: string): Promise<Category>;
    createProduct(name: string, description: string, price: bigint, imageUrl: string, categoryId: CategoryId, stock: bigint): Promise<Product>;
    deleteCategory(id: CategoryId): Promise<boolean>;
    deleteProduct(id: ProductId): Promise<boolean>;
    getCallerUserRole(): Promise<UserRole>;
    getCart(): Promise<Cart>;
    getCategory(id: CategoryId): Promise<Category | null>;
    getOrder(id: OrderId): Promise<Order | null>;
    getProduct(id: ProductId): Promise<Product | null>;
    isCallerAdmin(): Promise<boolean>;
    listAllOrders(): Promise<Array<Order>>;
    listCategories(): Promise<Array<Category>>;
    listOrders(): Promise<Array<Order>>;
    listProducts(): Promise<Array<Product>>;
    listProductsByCategory(categoryId: CategoryId): Promise<Array<Product>>;
    placeOrder(deliveryAddress: string): Promise<Order>;
    removeFromCart(productId: ProductId): Promise<void>;
    searchProducts(searchTerm: string): Promise<Array<Product>>;
    updateCartItem(productId: ProductId, quantity: bigint): Promise<void>;
    updateCategory(id: CategoryId, name: string, icon: string): Promise<boolean>;
    updateProduct(id: ProductId, name: string, description: string, price: bigint, imageUrl: string, categoryId: CategoryId, stock: bigint): Promise<boolean>;
    updateProductStock(id: ProductId, newStock: bigint): Promise<boolean>;
}
