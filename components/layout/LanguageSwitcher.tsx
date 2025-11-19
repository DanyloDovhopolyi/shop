"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import { Locale as LocaleConst, type Locale } from "@/types/i18n";
import { Button } from "@/components/ui";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (newLocale: Locale) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center border border-vd-border rounded-lg overflow-hidden">
      <Button
        onClick={() => switchLocale(LocaleConst.EN)}
        className={cn(
          "px-3 py-2 text-sm font-medium rounded-none",
          locale === LocaleConst.EN
            ? "bg-vd-accent text-white"
            : "bg-white text-vd-text hover:bg-vd-soft"
        )}
      >
        EN
      </Button>
      <Button
        onClick={() => switchLocale(LocaleConst.UK)}
        className={cn(
          "px-3 py-2 text-sm font-medium rounded-none",
          locale === LocaleConst.UK
            ? "bg-vd-accent text-white"
            : "bg-white text-vd-text hover:bg-vd-soft"
        )}
      >
        UK
      </Button>
    </div>
  );
}
