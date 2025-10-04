export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
  category: number;
}

export interface Category {
  id: number;
  name: string;
  slug: string;
}

export interface CartItem {
  id: number;
  product: Product;
  quantity: number;
}

export interface Order {
  id: number;
  created_at: string;
  total_price: number;
  items: { product_name: string; quantity: number; price: string }[];
}

export interface ProductView {
  id: number;
  product: Product;
  viewed_at: string;
}

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    productSuggestions?: Product[];
}
