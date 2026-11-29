"use client";

import { FormEvent, useEffect, useState } from "react";
import { X } from "lucide-react";
import { Product, ProductInput } from "@/types/product";

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: ProductInput) => void;
  initialData?: Product | null;
}

const emptyForm: ProductInput = {
  codigo: "",
  nombre: "",
  descripcion: "",
  precio: 0,
  stock: 0,
};

export function ProductFormModal({
  isOpen,
  onClose,
  onSubmit,
  initialData,
}: ProductFormModalProps) {
  const [form, setForm] = useState<ProductInput>(emptyForm);

  useEffect(() => {
    if (isOpen) {
      setForm(
        initialData
          ? {
              codigo: initialData.codigo,
              nombre: initialData.nombre,
              descripcion: initialData.descripcion ?? "",
              precio: initialData.precio,
              stock: initialData.stock,
            }
          : emptyForm
      );
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]:
        name === "precio" || name === "stock" ? parseFloat(value) || 0 : value,
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  const title = initialData ? "Editar producto" : "Nuevo producto";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl border border-black/[0.08] bg-white p-6 shadow-lg dark:border-white/[0.145] dark:bg-zinc-950">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-950 dark:text-zinc-50">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="rounded-lg p-2 text-zinc-500 transition hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="codigo"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Código
              </label>
              <input
                id="codigo"
                name="codigo"
                type="text"
                required
                value={form.codigo}
                onChange={handleChange}
                className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="nombre"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Nombre
              </label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                required
                value={form.nombre}
                onChange={handleChange}
                className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="descripcion"
              className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Descripción
            </label>
            <textarea
              id="descripcion"
              name="descripcion"
              rows={3}
              value={form.descripcion}
              onChange={handleChange}
              className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="precio"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Precio
              </label>
              <input
                id="precio"
                name="precio"
                type="number"
                min={0}
                step={0.01}
                required
                value={form.precio}
                onChange={handleChange}
                className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="stock"
                className="text-sm font-medium text-zinc-700 dark:text-zinc-300"
              >
                Stock
              </label>
              <input
                id="stock"
                name="stock"
                type="number"
                min={0}
                step={1}
                required
                value={form.stock}
                onChange={handleChange}
                className="rounded-lg border border-zinc-200 bg-white px-4 py-2.5 text-zinc-900 outline-none focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-zinc-200 px-5 py-2.5 text-sm font-medium text-zinc-700 transition hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:bg-zinc-800 dark:hover:bg-zinc-200"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
