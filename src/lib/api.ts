import type { LoginCredentials, SignupData } from './auth-types';
import type { CartItem, Category, Order, Product, ProductView } from './types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api';

async function fetchApi(path: string, options: RequestInit = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
  const headers = new Headers(options.headers || {});
  if (!(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'An unknown error occurred.' }));
    throw new Error(errorData.detail || errorData.message || `API Error: ${response.statusText}`);
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

// Auth
export const loginUser = (credentials: LoginCredentials) => fetchApi('/token/', { method: 'POST', body: JSON.stringify(credentials) });
export const signupUser = (data: SignupData) => fetchApi('/signup/', { method: 'POST', body: JSON.stringify(data) });

// Products and Categories
export const fetchTrendingProducts = (): Promise<Product[]> => fetchApi('/products/trending/');
export const fetchCategories = (): Promise<Category[]> => fetchApi('/categories/');
export const fetchProductsByCategory = (slug: string): Promise<Product[]> => fetchApi(`/categories/${slug}/products/`);
export const fetchProductById = (id: string): Promise<Product> => fetchApi(`/products/${id}/`);
export const fetchRecentlyViewedProducts = (): Promise<ProductView[]> => fetchApi('/product-views/recently-viewed/');

// Product Views
export const trackProductView = (productId: number, duration: number) => fetchApi('/product-views/', { method: 'POST', body: JSON.stringify({ product: productId, time_spent_seconds: duration }) });

// Cart
export const fetchCart = (): Promise<{items: CartItem[], total: number}> => fetchApi('/cart/');
export const addToCart = (productId: number, quantity: number = 1) => fetchApi('/cart/add/', { method: 'POST', body: JSON.stringify({ product_id: productId, quantity }) });
export const updateCartItem = (itemId: number, quantity: number) => fetchApi(`/cart/update/${itemId}/`, { method: 'POST', body: JSON.stringify({ quantity }) });
export const removeCartItem = (itemId: number) => fetchApi(`/cart/remove/${itemId}/`, { method: 'POST' });

// Orders
export const placeOrder = (): Promise<Order> => fetchApi('/orders/', { method: 'POST' });
export const fetchOrders = (): Promise<Order[]> => fetchApi('/orders/');

// Admin
export const adminFetchProducts = (): Promise<Product[]> => fetchApi('/admin/products/');
export const adminCreateProduct = (productData: FormData) => fetchApi('/admin/products/', { method: 'POST', body: productData });
export const adminUpdateProduct = (id: number, productData: FormData) => fetchApi(`/admin/products/${id}/`, { method: 'PUT', body: productData });
export const adminDeleteProduct = (id: number) => fetchApi(`/admin/products/${id}/`, { method: 'DELETE' });

export const adminFetchCategories = (): Promise<Category[]> => fetchApi('/admin/categories/');
export const adminCreateCategory = (categoryData: { name: string }) => fetchApi('/admin/categories/', { method: 'POST', body: JSON.stringify(categoryData) });
export const adminUpdateCategory = (id: number, categoryData: { name: string }) => fetchApi(`/admin/categories/${id}/`, { method: 'PUT', body: JSON.stringify(categoryData) });
export const adminDeleteCategory = (id: number) => fetchApi(`/admin/categories/${id}/`, { method: 'DELETE' });
