import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Product {
  _id: string;
  title: string;
  price: number;
  description: string;
  category: string;
  stock: number;
  images: string[];
  productType: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  page: number;
  pages: number;
}

export interface ProductFilters {
  page?: number;
  limit?: number;
  category?: string;
  search?: string;
  sort?: string;
  minPrice?: number;
  maxPrice?: number;
}

@Injectable({ providedIn: 'root' })
export class ProductService {
  private readonly api = inject(ApiService);

  getProducts(filters?: ProductFilters): Observable<ProductsResponse> {
    const params: Record<string, string | number | boolean> = {};
    if (filters) {
      if (filters.page) params['page'] = filters.page;
      if (filters.limit) params['limit'] = filters.limit;
      if (filters.category) params['category'] = filters.category;
      if (filters.search) params['search'] = filters.search;
      if (filters.sort) params['sort'] = filters.sort;
      if (filters.minPrice !== undefined) params['minPrice'] = filters.minPrice;
      if (filters.maxPrice !== undefined) params['maxPrice'] = filters.maxPrice;
    }
    return this.api.get<ProductsResponse>('/products', params);
  }

  getProduct(id: string): Observable<Product> {
    return this.api.get<Product>(`/products/${id}`);
  }

  createProduct(data: Partial<Product>): Observable<Product> {
    return this.api.post<Product>('/products', data);
  }

  updateProduct(id: string, data: Partial<Product>): Observable<Product> {
    return this.api.put<Product>(`/products/${id}`, data);
  }

  deleteProduct(id: string): Observable<{ message: string }> {
    return this.api.delete<{ message: string }>(`/products/${id}`);
  }
}
