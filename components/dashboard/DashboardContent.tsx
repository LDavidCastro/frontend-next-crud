"use client";

import { useEffect, useState } from "react";
import { LogOut, Plus } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import api from "@/lib/api";
import { API_ENDPOINTS } from "@/lib/config";
import { Product, ProductInput } from "@/types/product";
import { ProductTable } from "@/components/products/ProductTable";
import { ProductFormModal } from "@/components/products/ProductFormModal";
import { ConfirmDialog } from "@/components/products/ConfirmDialog";

const emptyProductInput: ProductInput = {
  codigo: "",
  nombre: "",
  descripcion: "",
  precio: 0,
  stock: 0,
};

export default function DashboardContent() {
  const { user, logout } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchProducts = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const { data } = await api.get<Product[]>(API_ENDPOINTS.products);
      setProducts(data);
    } catch (err: unknown) {
      setError(extractErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleCreate = () => {
    setEditingProduct(null);
    setIsModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleSubmit = async (formData: ProductInput) => {
    try {
      if (editingProduct) {
        const { data } = await api.patch<Product>(
          `${API_ENDPOINTS.products}/${editingProduct.id}`,
          formData
        );
        setProducts((prev) =>
          prev.map((p) => (p.id === editingProduct.id ? data : p))
        );
      } else {
        const { data } = await api.post<Product>(
          API_ENDPOINTS.products,
          formData
        );
        setProducts((prev) => [data, ...prev]);
      }
      setIsModalOpen(false);
    } catch (err: unknown) {
      alert(extractErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`${API_ENDPOINTS.products}/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setDeleteId(null);
    } catch (err: unknown) {
      alert(extractErrorMessage(err));
    }
  };

  const userDisplay = user?.nombre ?? user?.email ?? "Usuario";

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-black/[0.08] bg-white/80 px-6 py-4 backdrop-blur dark:border-white/[0.145] dark:bg-zinc-950/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-zinc-950 dark:text-zinc-50">
              Dashboard
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {userDisplay}
            </p>
          </div>
          <button
            onClick={logout}
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="flex-1 px-6 py-8">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
              Productos
            </h2>
            <button
              onClick={handleCreate}
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:bg-zinc-800 dark:hover:bg-zinc-200"
            >
              <Plus className="h-4 w-4" />
              Nuevo producto
            </button>
          </div>

          {error && (
            <p className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950 dark:text-red-400">
              {error}
            </p>
          )}

          {isLoading ? (
            <p className="text-center text-zinc-600 dark:text-zinc-400">
              Cargando productos...
            </p>
          ) : (
            <ProductTable
              products={products}
              onEdit={handleEdit}
              onDelete={setDeleteId}
            />
          )}
        </div>
      </main>

      <ProductFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        initialData={editingProduct}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        title="Eliminar producto"
        message="¿Estás seguro de que deseas eliminar este producto? Esta acción no se puede deshacer."
        onConfirm={() => deleteId && handleDelete(deleteId)}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}

function extractErrorMessage(err: unknown): string {
  if (typeof err === "object" && err !== null && "response" in err) {
    const axiosError = err as { response?: { data?: { message?: string } } };
    return (
      axiosError.response?.data?.message ??
      "Ocurrió un error inesperado. Inténtalo de nuevo."
    );
  }
  return "Ocurrió un error inesperado. Inténtalo de nuevo.";
}
