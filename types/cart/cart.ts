import type { Product } from "../product/product";

export interface CartItem extends Product {
  id: string | number; // Required in cart
  quantity: number;
}

export interface Cart {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}
