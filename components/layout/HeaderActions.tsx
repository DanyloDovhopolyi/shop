"use client";

import { SearchIcon } from "@/components/icons";
import { CartIcon } from "@/components/cart";
import { Button } from "@/components/ui";
import LanguageSwitcher from "./LanguageSwitcher";
import HeaderClient from "./HeaderClient";

export default function HeaderActions() {
  return (
    <div className="flex items-center gap-5">
      <Button variant="icon" aria-label="Search">
        <SearchIcon size={20} />
      </Button>
      <HeaderClient />
      <CartIcon />
      <LanguageSwitcher />
    </div>
  );
}
