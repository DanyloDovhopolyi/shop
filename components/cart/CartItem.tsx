"use client";

import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui";
import type { CartItem as CartItemType } from "@/types/cart";

interface CartItemProps {
  item: CartItemType;
}

const parsePrice = (priceString: string): number => {
  const numericString = priceString.replace(/[^0-9.]/g, "");
  return parseFloat(numericString) || 0;
};

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
};

export default function CartItem({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCart();

  const handleQuantityChange = (delta: number) => {
    const newQuantity = item.quantity + delta;
    updateQuantity(item.id, newQuantity);
  };

  const unitPrice = parsePrice(item.price);
  const totalPrice = unitPrice * item.quantity;

  return (
    <div className="flex items-center gap-4 py-4 border-b border-vd-border last:border-b-0">
      <div className="shrink-0">
        <div className="w-20 h-20 bg-vd-soft rounded-lg flex items-center justify-center">
          <span className="text-3xl">{item.image}</span>
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-heading text-lg text-vd-text mb-1 truncate">
          {item.name}
        </h3>
        <div className="flex flex-col">
          <p className="text-vd-accent font-semibold text-lg">
            {formatPrice(totalPrice)}
          </p>
          {item.quantity > 1 && (
            <p className="text-vd-muted text-sm">
              {formatPrice(unitPrice)} × {item.quantity}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <button
          onClick={() => handleQuantityChange(-1)}
          className="w-8 h-8 flex items-center justify-center border border-vd-border rounded hover:bg-vd-soft transition-colors"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="w-8 text-center font-medium text-vd-text">
          {item.quantity}
        </span>
        <button
          onClick={() => handleQuantityChange(1)}
          className="w-8 h-8 flex items-center justify-center border border-vd-border rounded hover:bg-vd-soft transition-colors"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <Button
        variant="icon"
        onClick={() => removeItem(item.id)}
        className="text-vd-muted hover:text-red-500"
        aria-label="Remove item"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
          />
        </svg>
      </Button>
    </div>
  );
}
