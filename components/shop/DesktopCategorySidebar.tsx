"use client";

import { cn } from "@/lib/utils";
import CategoryList from "./CategoryList";
import type { Category, CategoryKeyType } from "@/types/product";

interface DesktopCategorySidebarProps {
  categories: Category[];
  selectedCategory: CategoryKeyType | "all";
  onCategorySelect: (category: CategoryKeyType | "all") => void;
  title: string;
  allCategoriesLabel: string;
}

export default function DesktopCategorySidebar({
  categories,
  selectedCategory,
  onCategorySelect,
  title,
  allCategoriesLabel,
}: DesktopCategorySidebarProps) {
  return (
    <aside
      className={cn(
        "w-64 shrink-0 transition-all duration-300",
        "hidden lg:block",
        "lg:sticky lg:top-24 lg:h-[calc(100vh-8rem)]"
      )}
    >
      <div className="border border-vd-border/50 h-full overflow-y-auto">
        <div className="p-6 border-b border-vd-border/50">
          <h2 className="font-heading text-sm uppercase tracking-[0.2em] text-vd-text font-semibold">
            {title}
          </h2>
        </div>
        <CategoryList
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={onCategorySelect}
          allCategoriesLabel={allCategoriesLabel}
        />
      </div>
    </aside>
  );
}
