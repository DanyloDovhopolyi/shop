"use client";

import { useState, useMemo } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { AddToCartButton } from "@/components/cart";
import { MenuIcon } from "@/components/icons";
import { Button, List } from "@/components/ui";
import {
  DesktopCategorySidebar,
  MobileCategorySidebar,
} from "@/components/shop";
import type { Product, Category, CategoryKeyType } from "@/types/product";

interface ShopClientProps {
  products: (Product & { category: CategoryKeyType })[];
  categories: Category[];
}

export default function ShopClient({ products, categories }: ShopClientProps) {
  const t = useTranslations();
  const [selectedCategory, setSelectedCategory] = useState<
    CategoryKeyType | "all"
  >("all");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === "all") {
      return products;
    }
    return products.filter((product) => product.category === selectedCategory);
  }, [products, selectedCategory]);

  return (
    <section className="container mx-auto px-6 py-12 max-w-[1400px]">
      <div className="flex gap-12">
        <DesktopCategorySidebar
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={setSelectedCategory}
          title={t("categories.title")}
          allCategoriesLabel={t("shop.allCategories")}
        />

        <div className="flex-1 min-w-0">
          <Button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="lg:hidden mb-8 px-6 py-3 border border-vd-border/50 flex items-center gap-2 text-vd-text hover:border-vd-text transition-colors w-full justify-center text-sm uppercase tracking-wider bg-transparent hover:bg-transparent shadow-none"
          >
            <MenuIcon size={16} />
            <span className="font-medium">{t("categories.title")}</span>
          </Button>

          <MobileCategorySidebar
            isOpen={isSidebarOpen}
            onClose={() => setIsSidebarOpen(false)}
            categories={categories}
            selectedCategory={selectedCategory}
            onCategorySelect={setSelectedCategory}
            title={t("categories.title")}
            allCategoriesLabel={t("shop.allCategories")}
          />

          {/* Results Count */}
          <div className="mb-8 flex items-center justify-between">
            <p className="text-xs uppercase tracking-wider text-vd-muted">
              {filteredProducts.length}{" "}
              {filteredProducts.length === 1
                ? t("shop.product")
                : t("shop.products")}
            </p>
          </div>

          {/* Products Grid */}
          <List
            items={filteredProducts}
            getKey={(product, index) => product.id ?? index}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8"
            emptyState={
              <div className="flex flex-col items-center justify-center py-32 text-center border border-vd-border/30">
                <p className="text-vd-muted text-sm uppercase tracking-wider mb-2">
                  {t("shop.noProducts")}
                </p>
                <p className="text-vd-muted text-xs">
                  {t("shop.tryDifferentCategory")}
                </p>
              </div>
            }
            renderItem={(product) => (
              <div className="group cursor-pointer">
                <Link href={`/product/${product.id}`}>
                  <div className="aspect-3/4 bg-vd-soft mb-4 overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20 group-hover:opacity-30 transition-opacity">
                      {product.image}
                    </div>
                    <div className="absolute inset-0 bg-linear-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
                <div className="space-y-2">
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-heading text-base text-vd-text tracking-wide group-hover:text-vd-accent transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between">
                    <span className="text-vd-muted text-sm font-medium">
                      {product.price}
                    </span>
                    <AddToCartButton product={product} />
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      </div>
    </section>
  );
}
