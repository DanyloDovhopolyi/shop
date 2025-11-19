"use client";

import { useCart } from "@/contexts/CartContext";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui";
import { AddIcon } from "@/components/icons";
import type { Product } from "@/types/product";

interface AddToCartButtonProps {
  product: Product;
  variant?: "primary" | "secondary" | "small" | "icon";
}

export default function AddToCartButton({
  product,
  variant = "icon",
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const t = useTranslations();

  const handleAddToCart = () => {
    if (!product.id) {
      return;
    }
    addItem(product);
  };

  if (variant === "icon") {
    return (
      <Button
        variant="icon"
        onClick={handleAddToCart}
        aria-label={t("products.addToCart")}
        className="hover:bg-vd-soft rounded-full p-2"
      >
        <AddIcon size={18} />
      </Button>
    );
  }

  return (
    <Button variant={variant} onClick={handleAddToCart}>
      {t("products.addToCart")}
    </Button>
  );
}
