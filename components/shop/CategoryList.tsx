"use client";

import { List } from "@/components/ui";
import CategoryFilter from "./CategoryFilter";
import type { Category, CategoryKeyType } from "@/types/product";

interface CategoryListProps {
  categories: Category[];
  selectedCategory: CategoryKeyType | "all";
  onCategorySelect: (category: CategoryKeyType | "all") => void;
  allCategoriesLabel: string;
}

export default function CategoryList({
  categories,
  selectedCategory,
  onCategorySelect,
  allCategoriesLabel,
}: CategoryListProps) {
  return (
    <nav className="p-4">
      <CategoryFilter
        label={allCategoriesLabel}
        isActive={selectedCategory === "all"}
        onClick={() => onCategorySelect("all")}
      />
      <List
        items={categories}
        getKey={(category) => category.key}
        renderItem={(category) => (
          <CategoryFilter
            label={category.name}
            isActive={selectedCategory === category.key}
            onClick={() => onCategorySelect(category.key as CategoryKeyType)}
          />
        )}
      />
    </nav>
  );
}
