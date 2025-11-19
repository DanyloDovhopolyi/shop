import { defineRouting } from "next-intl/routing";
import { createNavigation } from "next-intl/navigation";
import { Locale } from "@/types/i18n";

export const routing = defineRouting({
  locales: [Locale.EN, Locale.UK],
  defaultLocale: Locale.EN,
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
