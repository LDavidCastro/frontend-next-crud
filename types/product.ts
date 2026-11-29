export interface Product {
  id: string;
  codigo: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductInput {
  codigo: string;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
}
