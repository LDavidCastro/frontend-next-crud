export interface Product {
  id: string;
  code: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductInput {
  code: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
}
