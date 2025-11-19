"use client";

import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

interface CategoryFilterProps {
  label: string;
  isActive: boolean;
  onClick: () => void;
}

export default function CategoryFilter({
  label,
  isActive,
  onClick,
}: CategoryFilterProps) {
  return (
    <Button
      onClick={onClick}
      className={cn(
        "w-full text-left px-4 py-3 text-sm rounded-none",
        "border-l-2",
        isActive
          ? "border-vd-text text-vd-text font-medium"
          : "border-transparent text-vd-muted hover:text-vd-text hover:border-vd-muted"
      )}
    >
      {label}
    </Button>
  );
}
