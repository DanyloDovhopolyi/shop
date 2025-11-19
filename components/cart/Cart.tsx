"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useCart } from "@/contexts/CartContext";
import { useTranslations } from "next-intl";
import CartItem from "./CartItem";
import { Button, List } from "@/components/ui";

export default function Cart() {
  const { cart, isOpen, closeCart, clearCart } = useCart();
  const t = useTranslations();
  const cartRef = useRef<HTMLDivElement>(null);

  // Handle escape key to close cart
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCart();
      }
    };

    // Prevent body scroll when cart is open
    document.body.style.overflow = "hidden";

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, closeCart]);

  // Focus management
  useEffect(() => {
    if (isOpen && cartRef.current) {
      const firstFocusable = cartRef.current.querySelector(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      ) as HTMLElement;
      firstFocusable?.focus();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const cartContent = (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity duration-300"
        onClick={closeCart}
        aria-hidden="true"
      />

      {/* Cart Sidebar */}
      <div
        ref={cartRef}
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-xl z-50 flex flex-col transition-transform duration-300"
        role="dialog"
        aria-modal="true"
        aria-label={t("cart.title")}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-vd-border">
          <h2 className="font-heading text-2xl text-vd-text">
            {t("cart.title")}
          </h2>
          <button
            onClick={closeCart}
            className="p-2 text-vd-muted hover:text-vd-text transition-colors"
            aria-label={t("cart.close")}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          <List
            items={cart.items}
            getKey={(item) => item.id}
            className="space-y-2"
            emptyState={
              <div className="flex flex-col items-center justify-center h-full text-center">
                <span className="text-6xl mb-4">🛒</span>
                <p className="text-vd-muted text-lg mb-2">{t("cart.empty")}</p>
                <p className="text-vd-muted text-sm">
                  {t("cart.emptyDescription")}
                </p>
              </div>
            }
            renderItem={(item) => <CartItem item={item} />}
          />
        </div>

        {/* Footer */}
        {cart.items.length > 0 && (
          <div className="border-t border-vd-border p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-vd-text font-medium">
                {t("cart.total")}
              </span>
              <span className="font-heading text-2xl text-vd-accent">
                {formatPrice(cart.totalPrice)}
              </span>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                onClick={clearCart}
                className="flex-1"
              >
                {t("cart.clear")}
              </Button>
              <Button variant="primary" onClick={closeCart} className="flex-1">
                {t("cart.checkout")}
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );

  // Render cart as portal at body level
  if (typeof window !== "undefined") {
    return createPortal(cartContent, document.body);
  }

  return null;
}
