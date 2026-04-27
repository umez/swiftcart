import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  Category,
  Order,
  OrderItem,
  OrderStatus,
  Product,
} from "../types";

// ─── Type adapters ───────────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toCategory(raw: any): Category {
  return {
    id: raw.id,
    name: raw.name,
    description: raw.description,
    imageUrl: raw.imageUrl ?? "",
    sortOrder: raw.sortOrder ?? 0n,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toProduct(raw: any): Product {
  return {
    id: raw.id,
    categoryId: raw.categoryId,
    name: raw.name,
    description: raw.description,
    price: raw.price,
    imageUrl: raw.imageUrl ?? "",
    stock: raw.stock,
    unit: raw.unit ?? "",
    isAvailable: raw.isAvailable ?? true,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function toOrder(raw: any): Order {
  return {
    id: raw.id,
    userId: raw.userId,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    items: (raw.items ?? []).map(
      (i: any): OrderItem => ({
        productId: i.productId,
        productName: i.productName,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
      }),
    ),
    totalAmount: raw.totalAmount,
    status: raw.status as OrderStatus,
    createdAt: raw.createdAt,
    address: raw.address ?? "",
  };
}

// ─── Categories ──────────────────────────────────────────────────────────────

export function useCategories() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).listCategories();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (result ?? []).map((c: any) => toCategory(c));
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useCategory(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Category | null>({
    queryKey: ["category", id?.toString()],
    queryFn: async () => {
      if (!id) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).getCategory(id);
      if (!result || result.__kind__ === "None") return null;
      return toCategory(result.value ?? result);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

// ─── Products ────────────────────────────────────────────────────────────────

export function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).listProducts();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (result ?? []).map((p: any) => toProduct(p));
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000,
  });
}

export function useProductsByCategory(categoryId: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products", "category", categoryId?.toString()],
    queryFn: async () => {
      if (!categoryId) return [];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).listProductsByCategory(categoryId);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (result ?? []).map((p: any) => toProduct(p));
    },
    enabled: !!actor && !isFetching && !!categoryId,
  });
}

export function useProduct(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!id) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).getProduct(id);
      if (!result || result.__kind__ === "None") return null;
      return toProduct(result.value ?? result);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useSearchProducts(query: string) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products", "search", query],
    queryFn: async () => {
      if (!query.trim()) return [];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).searchProducts(query);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (result ?? []).map((p: any) => toProduct(p));
    },
    enabled: !!actor && !isFetching && query.trim().length > 1,
  });
}

// ─── Admin: categories mutations ─────────────────────────────────────────────

export function useCreateCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Category, "id">) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).createCategory(data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useUpdateCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Category) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).updateCategory(data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

export function useDeleteCategory() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).deleteCategory(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["categories"] }),
  });
}

// ─── Admin: product mutations ─────────────────────────────────────────────────

export function useCreateProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Omit<Product, "id">) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).createProduct(data);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: Product) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).updateProduct(data);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).deleteProduct(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

export function useUpdateProductStock() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, stock }: { id: bigint; stock: bigint }) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).updateProductStock(id, stock);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["products"] }),
  });
}

// ─── Orders ──────────────────────────────────────────────────────────────────

export function useMyOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order[]>({
    queryKey: ["orders", "mine"],
    queryFn: async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).listOrders();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (result ?? []).map((o: any) => toOrder(o));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useOrder(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order | null>({
    queryKey: ["order", id?.toString()],
    queryFn: async () => {
      if (!id) return null;
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).getOrder(id);
      if (!result || result.__kind__ === "None") return null;
      return toOrder(result.value ?? result);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useAllOrders() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Order[]>({
    queryKey: ["orders", "all"],
    queryFn: async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).listAllOrders();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (result ?? []).map((o: any) => toOrder(o));
    },
    enabled: !!actor && !isFetching,
  });
}

export function usePlaceOrder() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      items,
      address,
    }: {
      items: { productId: bigint; quantity: bigint }[];
      address: string;
    }) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).placeOrder(items, address);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["orders"] });
      qc.invalidateQueries({ queryKey: ["products"] });
    },
  });
}

export function useConfirmOrder() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).confirmOrder(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["orders"] }),
  });
}

// ─── Admin check ─────────────────────────────────────────────────────────────

export function useIsAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).isAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetAdmin() {
  const { actor } = useActor(createActor);
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      principal,
      isAdmin,
    }: {
      principal: string;
      isAdmin: boolean;
    }) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).setAdmin(principal, isAdmin);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["isAdmin"] }),
  });
}
