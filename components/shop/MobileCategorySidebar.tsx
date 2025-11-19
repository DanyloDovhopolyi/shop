"use client";

import { DismissIcon } from "@/components/icons";
import CategoryList from "./CategoryList";
import type { Category, CategoryKeyType } from "@/types/product";

interface MobileCategorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  selectedCategory: CategoryKeyType | "all";
  onCategorySelect: (category: CategoryKeyType | "all") => void;
  title: string;
  allCategoriesLabel: string;
}

export default function MobileCategorySidebar({
  isOpen,
  onClose,
  categories,
  selectedCategory,
  onCategorySelect,
  title,
  allCategoriesLabel,
}: MobileCategorySidebarProps) {
  if (!isOpen) return null;

  const handleCategorySelect = (category: CategoryKeyType | "all") => {
    onCategorySelect(category);
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        onClick={onClose}
      />

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-72 bg-white shadow-2xl z-50 lg:hidden overflow-y-auto">
        <div className="border-b border-vd-border/50 p-6 flex items-center justify-between">
          <h2 className="font-heading text-sm uppercase tracking-[0.2em] text-vd-text font-semibold">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-vd-muted hover:text-vd-text transition-colors"
            aria-label="Close sidebar"
          >
            <DismissIcon size={20} />
          </button>
        </div>
        <CategoryList
          categories={categories}
          selectedCategory={selectedCategory}
          onCategorySelect={handleCategorySelect}
          allCategoriesLabel={allCategoriesLabel}
        />
      </aside>
    </>
  );
}
