"use client";

import { useCart } from "@/contexts/CartContext";
import { ShoppingBagIcon } from "@/components/icons";

export default function CartIcon() {
  const { cart, toggleCart } = useCart();

  return (
    <button
      onClick={toggleCart}
      className="p-2 text-vd-text hover:text-vd-accent transition-colors relative"
      aria-label="Shopping cart"
    >
      <ShoppingBagIcon size={22} />
      {cart.totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-vd-accent text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {cart.totalItems > 9 ? "9+" : cart.totalItems}
        </span>
      )}
    </button>
  );
}
