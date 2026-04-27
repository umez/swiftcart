import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Navigate } from "@tanstack/react-router";
import {
  ChevronDown,
  ChevronUp,
  LayoutGrid,
  Loader2,
  Package,
  Pencil,
  Plus,
  ShieldCheck,
  Tag,
  Trash2,
  UserCog,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { Layout } from "../components/Layout";
import { useAuth } from "../hooks/use-auth";
import {
  useAllOrders,
  useCategories,
  useConfirmOrder,
  useCreateCategory,
  useCreateProduct,
  useDeleteCategory,
  useDeleteProduct,
  useIsAdmin,
  useProducts,
  useSetAdmin,
  useUpdateCategory,
  useUpdateProduct,
  useUpdateProductStock,
} from "../hooks/use-backend";
import { formatPrice, getOrderStatusLabel } from "../types";
import type { Category, Order, Product } from "../types";

// ─── Stats bar ─────────────────────────────────────────────────────────────

function StatsBar({
  products,
  categories,
  orders,
}: {
  products: Product[];
  categories: Category[];
  orders: Order[];
}) {
  const pendingCount = orders.filter(
    (o) => getOrderStatusLabel(o.status) === "Pending",
  ).length;

  const stats = [
    { label: "Products", value: products.length, icon: "📦" },
    { label: "Categories", value: categories.length, icon: "🗂️" },
    { label: "Pending Orders", value: pendingCount, icon: "⏳" },
  ];

  return (
    <div
      data-ocid="admin.stats_bar"
      className="grid grid-cols-3 gap-2 px-4 py-3 bg-muted/40 border-b border-border"
    >
      {stats.map((s) => (
        <div
          key={s.label}
          className="flex flex-col items-center justify-center bg-card rounded-xl py-2.5 px-2 border border-border shadow-sm"
        >
          <span className="text-lg leading-none mb-0.5">{s.icon}</span>
          <span className="text-[18px] font-black text-foreground leading-none">
            {s.value}
          </span>
          <span className="text-[9px] text-muted-foreground font-medium mt-0.5 text-center leading-tight">
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Category modal ────────────────────────────────────────────────────────

interface CategoryFormData {
  name: string;
  description: string;
  imageUrl: string;
  sortOrder: number;
}

const DEFAULT_CAT_FORM: CategoryFormData = {
  name: "",
  description: "",
  imageUrl: "",
  sortOrder: 0,
};

function CategoryModal({
  open,
  onClose,
  editing,
}: {
  open: boolean;
  onClose: () => void;
  editing: Category | null;
}) {
  const createCategory = useCreateCategory();
  const updateCategory = useUpdateCategory();
  const [form, setForm] = useState<CategoryFormData>(
    editing
      ? {
          name: editing.name,
          description: editing.description,
          imageUrl: editing.imageUrl,
          sortOrder: Number(editing.sortOrder),
        }
      : DEFAULT_CAT_FORM,
  );

  function set(field: keyof CategoryFormData, value: string | number) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit() {
    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }
    try {
      if (editing) {
        await updateCategory.mutateAsync({
          ...editing,
          name: form.name.trim(),
          description: form.description.trim(),
          imageUrl: form.imageUrl.trim(),
          sortOrder: BigInt(form.sortOrder),
        });
        toast.success("Category updated");
      } else {
        await createCategory.mutateAsync({
          name: form.name.trim(),
          description: form.description.trim(),
          imageUrl: form.imageUrl.trim(),
          sortOrder: BigInt(form.sortOrder),
        });
        toast.success("Category created");
      }
      onClose();
    } catch {
      toast.error(
        editing ? "Failed to update category" : "Failed to create category",
      );
    }
  }

  const isPending = createCategory.isPending || updateCategory.isPending;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="admin.category_dialog"
        className="max-w-sm mx-auto"
      >
        <DialogHeader>
          <DialogTitle className="text-sm font-bold">
            {editing ? "Edit Category" : "New Category"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label className="text-xs mb-1 block">Name *</Label>
            <Input
              data-ocid="admin.category_name_input"
              placeholder="e.g. Fresh Fruits"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="h-9 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Description</Label>
            <Textarea
              data-ocid="admin.category_description_input"
              placeholder="Short description..."
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              className="text-sm resize-none h-16"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Image URL</Label>
            <Input
              data-ocid="admin.category_image_input"
              placeholder="https://..."
              value={form.imageUrl}
              onChange={(e) => set("imageUrl", e.target.value)}
              className="h-9 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Sort Order</Label>
            <Input
              data-ocid="admin.category_sort_input"
              type="number"
              min={0}
              value={form.sortOrder}
              onChange={(e) => set("sortOrder", Number(e.target.value))}
              className="h-9 text-sm"
            />
          </div>
        </div>
        <DialogFooter className="gap-2">
          <Button
            data-ocid="admin.category_cancel_button"
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            data-ocid="admin.category_submit_button"
            type="button"
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={handleSubmit}
            disabled={isPending}
          >
            {isPending ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : editing ? (
              "Update"
            ) : (
              "Create"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Product modal ──────────────────────────────────────────────────────────

interface ProductFormData {
  name: string;
  description: string;
  price: string;
  imageUrl: string;
  categoryId: string;
  stock: string;
  unit: string;
  isAvailable: boolean;
}

const DEFAULT_PROD_FORM: ProductFormData = {
  name: "",
  description: "",
  price: "",
  imageUrl: "",
  categoryId: "",
  stock: "0",
  unit: "",
  isAvailable: true,
};

function ProductModal({
  open,
  onClose,
  editing,
  categories,
}: {
  open: boolean;
  onClose: () => void;
  editing: Product | null;
  categories: Category[];
}) {
  const createProduct = useCreateProduct();
  const updateProduct = useUpdateProduct();
  const [form, setForm] = useState<ProductFormData>(
    editing
      ? {
          name: editing.name,
          description: editing.description,
          price: String(Number(editing.price)),
          imageUrl: editing.imageUrl,
          categoryId: editing.categoryId.toString(),
          stock: String(Number(editing.stock)),
          unit: editing.unit,
          isAvailable: editing.isAvailable,
        }
      : DEFAULT_PROD_FORM,
  );

  function set(field: keyof ProductFormData, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit() {
    if (!form.name.trim()) {
      toast.error("Name is required");
      return;
    }
    if (!form.price || Number(form.price) <= 0) {
      toast.error("Valid price is required");
      return;
    }
    if (!form.categoryId) {
      toast.error("Category is required");
      return;
    }
    try {
      const payload = {
        name: form.name.trim(),
        description: form.description.trim(),
        price: BigInt(Math.round(Number(form.price))),
        imageUrl: form.imageUrl.trim(),
        categoryId: BigInt(form.categoryId),
        stock: BigInt(Math.max(0, Number(form.stock))),
        unit: form.unit.trim(),
        isAvailable: form.isAvailable,
      };
      if (editing) {
        await updateProduct.mutateAsync({ ...payload, id: editing.id });
        toast.success("Product updated");
      } else {
        await createProduct.mutateAsync(payload);
        toast.success("Product created");
      }
      onClose();
    } catch {
      toast.error(
        editing ? "Failed to update product" : "Failed to create product",
      );
    }
  }

  const isPending = createProduct.isPending || updateProduct.isPending;

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="admin.product_dialog"
        className="max-w-sm mx-auto max-h-[90vh] overflow-y-auto"
      >
        <DialogHeader>
          <DialogTitle className="text-sm font-bold">
            {editing ? "Edit Product" : "New Product"}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label className="text-xs mb-1 block">Name *</Label>
            <Input
              data-ocid="admin.product_name_input"
              placeholder="e.g. Aashirvaad Atta, 5kg"
              value={form.name}
              onChange={(e) => set("name", e.target.value)}
              className="h-9 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs mb-1 block">Description</Label>
            <Textarea
              data-ocid="admin.product_description_input"
              placeholder="Product description..."
              value={form.description}
              onChange={(e) => set("description", e.target.value)}
              className="text-sm resize-none h-16"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs mb-1 block">Price (paise) *</Label>
              <Input
                data-ocid="admin.product_price_input"
                type="number"
                min={0}
                placeholder="e.g. 24900"
                value={form.price}
                onChange={(e) => set("price", e.target.value)}
                className="h-9 text-sm"
              />
              {form.price && Number(form.price) > 0 && (
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  = {formatPrice(Number(form.price))}
                </p>
              )}
            </div>
            <div>
              <Label className="text-xs mb-1 block">Unit</Label>
              <Input
                data-ocid="admin.product_unit_input"
                placeholder="e.g. 1kg, 500g, 1L"
                value={form.unit}
                onChange={(e) => set("unit", e.target.value)}
                className="h-9 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <Label className="text-xs mb-1 block">Category *</Label>
              <select
                data-ocid="admin.product_category_select"
                value={form.categoryId}
                onChange={(e) => set("categoryId", e.target.value)}
                className="w-full h-9 rounded-md border border-input bg-background px-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              >
                <option value="">Select...</option>
                {categories.map((c) => (
                  <option key={c.id.toString()} value={c.id.toString()}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label className="text-xs mb-1 block">Stock</Label>
              <Input
                data-ocid="admin.product_stock_input"
                type="number"
                min={0}
                value={form.stock}
                onChange={(e) => set("stock", e.target.value)}
                className="h-9 text-sm"
              />
            </div>
          </div>
          <div>
            <Label className="text-xs mb-1 block">Image URL</Label>
            <Input
              data-ocid="admin.product_image_input"
              placeholder="https://..."
              value={form.imageUrl}
              onChange={(e) => set("imageUrl", e.target.value)}
              className="h-9 text-sm"
            />
          </div>
          <label className="flex items-center gap-2 cursor-pointer select-none">
            <input
              data-ocid="admin.product_available_checkbox"
              type="checkbox"
              checked={form.isAvailable}
              onChange={(e) => set("isAvailable", e.target.checked)}
              className="accent-primary w-4 h-4"
            />
            <span className="text-xs text-foreground">Available for sale</span>
          </label>
        </div>
        <DialogFooter className="gap-2">
          <Button
            data-ocid="admin.product_cancel_button"
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
          >
            Cancel
          </Button>
          <Button
            data-ocid="admin.product_submit_button"
            type="button"
            size="sm"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={handleSubmit}
            disabled={isPending}
          >
            {isPending ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : editing ? (
              "Update"
            ) : (
              "Create"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Stock dialog ──────────────────────────────────────────────────────────

function StockDialog({
  product,
  open,
  onClose,
}: {
  product: Product | null;
  open: boolean;
  onClose: () => void;
}) {
  const [stock, setStock] = useState(product ? Number(product.stock) : 0);
  const updateStock = useUpdateProductStock();

  if (!product) return null;

  async function handleSave() {
    if (!product) return;
    try {
      await updateStock.mutateAsync({ id: product.id, stock: BigInt(stock) });
      toast.success("Stock updated");
      onClose();
    } catch {
      toast.error("Failed to update stock");
    }
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        data-ocid="admin.stock_dialog"
        className="max-w-xs mx-auto"
      >
        <DialogHeader>
          <DialogTitle className="text-sm font-bold">Update Stock</DialogTitle>
        </DialogHeader>
        <p className="text-xs text-muted-foreground truncate">{product.name}</p>
        <div>
          <Label className="text-xs mb-1 block">Stock quantity</Label>
          <Input
            data-ocid="admin.stock_input"
            type="number"
            min={0}
            value={stock}
            onChange={(e) => setStock(Number(e.target.value))}
            className="h-9"
          />
        </div>
        <DialogFooter>
          <Button
            data-ocid="admin.stock_cancel_button"
            variant="outline"
            size="sm"
            onClick={onClose}
            type="button"
          >
            Cancel
          </Button>
          <Button
            data-ocid="admin.stock_save_button"
            size="sm"
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            onClick={handleSave}
            disabled={updateStock.isPending}
            type="button"
          >
            {updateStock.isPending ? (
              <Loader2 className="w-3 h-3 animate-spin" />
            ) : (
              "Save"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ─── Products tab ──────────────────────────────────────────────────────────

function ProductsTab({ categories }: { categories: Category[] }) {
  const { data: products = [], isLoading } = useProducts();
  const deleteProduct = useDeleteProduct();
  const [stockProduct, setStockProduct] = useState<Product | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  async function handleDelete(id: bigint) {
    if (!window.confirm("Delete this product?")) return;
    try {
      await deleteProduct.mutateAsync(id);
      toast.success("Product deleted");
    } catch {
      toast.error("Failed to delete product");
    }
  }

  function openAdd() {
    setEditProduct(null);
    setModalOpen(true);
  }
  function openEdit(p: Product) {
    setEditProduct(p);
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditProduct(null);
  }

  if (isLoading) {
    return (
      <div className="space-y-2 p-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div data-ocid="admin.products_section">
      <div className="flex justify-between items-center px-4 py-2 border-b border-border bg-muted/20">
        <span className="text-xs text-muted-foreground font-medium">
          {products.length} products
        </span>
        <Button
          data-ocid="admin.add_product_button"
          size="sm"
          type="button"
          className="h-7 text-xs bg-primary text-primary-foreground hover:bg-primary/90 gap-1"
          onClick={openAdd}
        >
          <Plus className="w-3 h-3" /> Add Product
        </Button>
      </div>

      {products.length === 0 ? (
        <div
          data-ocid="admin.products_empty_state"
          className="flex flex-col items-center justify-center py-14 text-center"
        >
          <Package className="w-10 h-10 text-muted-foreground mb-2" />
          <p className="text-sm font-semibold text-foreground">
            No products yet
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Add your first product to get started
          </p>
          <Button
            data-ocid="admin.products_empty_add_button"
            size="sm"
            type="button"
            className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 gap-1"
            onClick={openAdd}
          >
            <Plus className="w-3 h-3" /> Add Product
          </Button>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {products.map((product, idx) => (
            <div
              key={product.id.toString()}
              data-ocid={`admin.product.item.${idx + 1}`}
              className="flex items-center gap-2.5 px-4 py-2.5"
            >
              <div className="w-10 h-10 rounded-lg bg-muted border border-border overflow-hidden flex-shrink-0">
                {product.imageUrl ? (
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm">
                    🛒
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[12px] font-semibold text-foreground truncate">
                  {product.name}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[11px] font-bold text-accent">
                    {formatPrice(product.price)}
                  </span>
                  <span className="text-[10px] text-muted-foreground">·</span>
                  <span
                    className={`text-[10px] font-medium ${Number(product.stock) === 0 ? "text-destructive" : "text-muted-foreground"}`}
                  >
                    Stock: {Number(product.stock)}
                  </span>
                  {!product.isAvailable && (
                    <Badge className="text-[9px] h-4 px-1 bg-muted text-muted-foreground">
                      Hidden
                    </Badge>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1 flex-shrink-0">
                <Button
                  data-ocid={`admin.product.stock_button.${idx + 1}`}
                  size="sm"
                  type="button"
                  variant="outline"
                  className="h-7 text-[11px] px-2 border-border"
                  onClick={() => setStockProduct(product)}
                >
                  Stock
                </Button>
                <Button
                  data-ocid={`admin.product.edit_button.${idx + 1}`}
                  size="icon"
                  type="button"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground hover:text-primary"
                  onClick={() => openEdit(product)}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  data-ocid={`admin.product.delete_button.${idx + 1}`}
                  size="icon"
                  type="button"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => handleDelete(product.id)}
                  disabled={deleteProduct.isPending}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <StockDialog
        product={stockProduct}
        open={!!stockProduct}
        onClose={() => setStockProduct(null)}
      />
      <ProductModal
        open={modalOpen}
        onClose={closeModal}
        editing={editProduct}
        categories={categories}
      />
    </div>
  );
}

// ─── Categories tab ────────────────────────────────────────────────────────

function CategoriesTab() {
  const { data: categories = [], isLoading } = useCategories();
  const deleteCategory = useDeleteCategory();
  const [modalOpen, setModalOpen] = useState(false);
  const [editCat, setEditCat] = useState<Category | null>(null);

  async function handleDelete(id: bigint) {
    if (!window.confirm("Delete this category?")) return;
    try {
      await deleteCategory.mutateAsync(id);
      toast.success("Category deleted");
    } catch {
      toast.error("Failed to delete category");
    }
  }

  function openAdd() {
    setEditCat(null);
    setModalOpen(true);
  }
  function openEdit(c: Category) {
    setEditCat(c);
    setModalOpen(true);
  }
  function closeModal() {
    setModalOpen(false);
    setEditCat(null);
  }

  if (isLoading) {
    return (
      <div className="space-y-2 p-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-14 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div data-ocid="admin.categories_section">
      <div className="flex justify-between items-center px-4 py-2 border-b border-border bg-muted/20">
        <span className="text-xs text-muted-foreground font-medium">
          {categories.length} categories
        </span>
        <Button
          data-ocid="admin.add_category_button"
          size="sm"
          type="button"
          className="h-7 text-xs bg-primary text-primary-foreground hover:bg-primary/90 gap-1"
          onClick={openAdd}
        >
          <Plus className="w-3 h-3" /> Add Category
        </Button>
      </div>

      {categories.length === 0 ? (
        <div
          data-ocid="admin.categories_empty_state"
          className="flex flex-col items-center justify-center py-14 text-center"
        >
          <LayoutGrid className="w-10 h-10 text-muted-foreground mb-2" />
          <p className="text-sm font-semibold text-foreground">
            No categories yet
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Add your first category to organise products
          </p>
          <Button
            data-ocid="admin.categories_empty_add_button"
            size="sm"
            type="button"
            className="mt-4 bg-primary text-primary-foreground hover:bg-primary/90 gap-1"
            onClick={openAdd}
          >
            <Plus className="w-3 h-3" /> Add Category
          </Button>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {categories.map((cat, idx) => (
            <div
              key={cat.id.toString()}
              data-ocid={`admin.category.item.${idx + 1}`}
              className="flex items-center gap-3 px-4 py-2.5"
            >
              <div className="w-9 h-9 rounded-lg bg-muted border border-border overflow-hidden flex-shrink-0">
                {cat.imageUrl ? (
                  <img
                    src={cat.imageUrl}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-sm">
                    🧺
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13px] font-semibold text-foreground truncate">
                  {cat.name}
                </p>
                {cat.description && (
                  <p className="text-[10px] text-muted-foreground truncate">
                    {cat.description}
                  </p>
                )}
              </div>
              <div className="flex items-center gap-1">
                <Button
                  data-ocid={`admin.category.edit_button.${idx + 1}`}
                  size="icon"
                  type="button"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground hover:text-primary"
                  onClick={() => openEdit(cat)}
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  data-ocid={`admin.category.delete_button.${idx + 1}`}
                  size="icon"
                  type="button"
                  variant="ghost"
                  className="h-7 w-7 text-muted-foreground hover:text-destructive"
                  onClick={() => handleDelete(cat.id)}
                  disabled={deleteCategory.isPending}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <CategoryModal open={modalOpen} onClose={closeModal} editing={editCat} />
    </div>
  );
}

// ─── Order items expander ───────────────────────────────────────────────────

function OrderItemsExpander({ order }: { order: Order }) {
  const [expanded, setExpanded] = useState(false);
  const statusLabel = getOrderStatusLabel(order.status);
  const confirmOrder = useConfirmOrder();
  const isPending = statusLabel === "Pending";

  async function handleConfirm() {
    try {
      await confirmOrder.mutateAsync(order.id);
      toast.success("Order confirmed");
    } catch {
      toast.error("Failed to confirm order");
    }
  }

  const createdDate = new Date(Number(order.createdAt) / 1_000_000);
  const dateStr = createdDate.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  const truncatedUserId =
    order.userId.length > 16
      ? `${order.userId.slice(0, 8)}…${order.userId.slice(-4)}`
      : order.userId;

  return (
    <div className="border-b border-border last:border-b-0">
      <div className="flex items-start gap-2 px-4 py-2.5">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="text-[12px] font-bold text-foreground">
              #{order.id.toString()}
            </span>
            <Badge
              className={`text-[9px] h-4 px-1.5 font-semibold ${
                statusLabel === "Confirmed"
                  ? "bg-primary/15 text-primary border-primary/30"
                  : statusLabel === "Delivered"
                    ? "bg-primary/10 text-primary/80 border-primary/20"
                    : statusLabel === "Cancelled"
                      ? "bg-destructive/15 text-destructive border-destructive/30"
                      : "bg-accent/15 text-accent border-accent/30"
              } border`}
            >
              {statusLabel}
            </Badge>
          </div>
          <p className="text-[10px] text-muted-foreground mt-0.5 truncate">
            {truncatedUserId}
          </p>
          <p className="text-[10px] text-muted-foreground">
            {dateStr} · {order.items.length} item
            {order.items.length !== 1 ? "s" : ""} ·{" "}
            <span className="font-semibold text-foreground">
              {formatPrice(order.totalAmount)}
            </span>
          </p>
          {order.address && (
            <p className="text-[10px] text-muted-foreground truncate mt-0.5">
              📍 {order.address}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 flex-shrink-0">
          {isPending && (
            <Button
              data-ocid="admin.order.confirm_button"
              size="sm"
              type="button"
              className="h-6 text-[10px] px-2 bg-primary text-primary-foreground hover:bg-primary/90"
              onClick={handleConfirm}
              disabled={confirmOrder.isPending}
            >
              {confirmOrder.isPending ? (
                <Loader2 className="w-3 h-3 animate-spin" />
              ) : (
                "Confirm"
              )}
            </Button>
          )}
          <button
            type="button"
            data-ocid="admin.order.expand_button"
            className="h-6 w-6 flex items-center justify-center text-muted-foreground hover:text-foreground transition-smooth rounded"
            onClick={() => setExpanded((v) => !v)}
            aria-label={
              expanded ? "Collapse order items" : "Expand order items"
            }
          >
            {expanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
      {expanded && (
        <div className="px-4 pb-3 bg-muted/30">
          <div className="rounded-lg border border-border overflow-hidden">
            {order.items.map((item, i) => (
              <div
                key={item.productId.toString()}
                className={`flex items-center justify-between px-3 py-1.5 text-[11px] ${
                  i < order.items.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <span className="text-foreground font-medium truncate">
                  {item.productName}
                </span>
                <span className="text-muted-foreground ml-2 flex-shrink-0">
                  ×{Number(item.quantity)} · {formatPrice(item.unitPrice)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Orders tab ────────────────────────────────────────────────────────────

function OrdersTab() {
  const { data: orders = [], isLoading } = useAllOrders();

  if (isLoading) {
    return (
      <div className="space-y-2 p-4">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 rounded-lg" />
        ))}
      </div>
    );
  }

  return (
    <div data-ocid="admin.orders_section">
      <div className="px-4 py-2 border-b border-border bg-muted/20">
        <span className="text-xs text-muted-foreground font-medium">
          {orders.length} orders
        </span>
      </div>

      {orders.length === 0 ? (
        <div
          data-ocid="admin.orders_empty_state"
          className="flex flex-col items-center justify-center py-14 text-center"
        >
          <Tag className="w-10 h-10 text-muted-foreground mb-2" />
          <p className="text-sm font-semibold text-foreground">No orders yet</p>
          <p className="text-xs text-muted-foreground mt-1">
            Orders placed by customers will appear here
          </p>
        </div>
      ) : (
        <div>
          {orders.map((order, idx) => (
            <div
              key={order.id.toString()}
              data-ocid={`admin.order.item.${idx + 1}`}
            >
              <OrderItemsExpander order={order} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Admin management section ──────────────────────────────────────────────

function AdminManagementSection() {
  const [principal, setPrincipal] = useState("");
  const setAdmin = useSetAdmin();

  async function handleSetAdmin() {
    if (!principal.trim()) {
      toast.error("Enter a principal ID");
      return;
    }
    try {
      await setAdmin.mutateAsync({
        principal: principal.trim(),
        isAdmin: true,
      });
      toast.success("Admin role granted");
      setPrincipal("");
    } catch {
      toast.error("Failed to set admin role");
    }
  }

  return (
    <div
      data-ocid="admin.management_section"
      className="mx-4 mt-4 mb-6 rounded-xl border border-border bg-card overflow-hidden"
    >
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-muted/20">
        <UserCog className="w-4 h-4 text-primary" />
        <span className="text-xs font-semibold text-foreground">
          Admin Management
        </span>
      </div>
      <div className="px-4 py-3">
        <Label className="text-xs mb-1.5 block text-muted-foreground">
          Grant admin role to a principal ID
        </Label>
        <div className="flex gap-2">
          <Input
            data-ocid="admin.set_admin_input"
            placeholder="Principal ID (e.g. abc12-...)"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="h-9 text-xs flex-1"
          />
          <Button
            data-ocid="admin.set_admin_button"
            size="sm"
            type="button"
            className="h-9 text-xs bg-primary text-primary-foreground hover:bg-primary/90 flex-shrink-0"
            onClick={handleSetAdmin}
            disabled={setAdmin.isPending}
          >
            {setAdmin.isPending ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              "Set Admin"
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}

// ─── Admin page ────────────────────────────────────────────────────────────

export default function Admin() {
  const { isAuthenticated, isInitializing } = useAuth();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsAdmin();
  const { data: products = [] } = useProducts();
  const { data: categories = [] } = useCategories();
  const { data: orders = [] } = useAllOrders();

  if (isInitializing || checkingAdmin) {
    return (
      <Layout>
        <div className="p-4 space-y-3">
          <Skeleton className="h-10 rounded-lg" />
          <Skeleton className="h-20 rounded-lg" />
          <Skeleton className="h-40 rounded-lg" />
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated || !isAdmin) {
    return <Navigate to="/" />;
  }

  return (
    <Layout>
      <div data-ocid="admin.page">
        {/* ── Header ── */}
        <div className="px-4 pt-4 pb-3 flex items-center gap-2 border-b border-border bg-card">
          <ShieldCheck className="w-5 h-5 text-primary" />
          <h1 className="text-lg font-black text-foreground">Admin Panel</h1>
        </div>

        {/* ── Stats bar ── */}
        <StatsBar products={products} categories={categories} orders={orders} />

        {/* ── Tabs ── */}
        <Tabs defaultValue="products" className="w-full">
          <TabsList
            className="w-full rounded-none border-b border-border bg-card h-10 px-0"
            data-ocid="admin.tabs"
          >
            <TabsTrigger
              data-ocid="admin.products_tab"
              value="products"
              className="flex-1 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none text-xs font-semibold"
            >
              <Package className="w-3.5 h-3.5 mr-1" /> Products
            </TabsTrigger>
            <TabsTrigger
              data-ocid="admin.categories_tab"
              value="categories"
              className="flex-1 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none text-xs font-semibold"
            >
              <LayoutGrid className="w-3.5 h-3.5 mr-1" /> Categories
            </TabsTrigger>
            <TabsTrigger
              data-ocid="admin.orders_tab"
              value="orders"
              className="flex-1 rounded-none data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:shadow-none text-xs font-semibold"
            >
              <Tag className="w-3.5 h-3.5 mr-1" /> Orders
            </TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="mt-0">
            <ProductsTab categories={categories} />
          </TabsContent>
          <TabsContent value="categories" className="mt-0">
            <CategoriesTab />
          </TabsContent>
          <TabsContent value="orders" className="mt-0">
            <OrdersTab />
          </TabsContent>
        </Tabs>

        {/* ── Admin Management ── */}
        <AdminManagementSection />
      </div>
    </Layout>
  );
}
