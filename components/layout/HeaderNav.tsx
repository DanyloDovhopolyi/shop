"use client";

import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

interface HeaderNavProps {
  currentPath?: string;
}

export default function HeaderNav({ currentPath = "/" }: HeaderNavProps) {
  const t = useTranslations();

  return (
    <>
      <Link
        href="/"
        className="font-logo text-5xl tracking-wide text-vd-text hover:text-vd-accent transition-colors duration-300 relative group"
        style={{ fontFamily: "var(--font-logo)" }}
      >
        <span className="relative z-10">{t("header.title")}</span>
        <span className="absolute inset-0 bg-linear-to-r from-vd-accent/0 via-vd-accent/5 to-vd-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
      </Link>

      <div className="hidden md:flex items-center gap-10">
        <Link
          href="/"
          className={`text-sm uppercase tracking-wider transition-colors ${
            currentPath === "/"
              ? "text-vd-accent font-medium"
              : "text-vd-text hover:text-vd-accent"
          }`}
        >
          {t("common.home")}
        </Link>
        <Link
          href="/shop"
          className={`text-sm uppercase tracking-wider transition-colors ${
            currentPath === "/shop"
              ? "text-vd-accent font-medium"
              : "text-vd-text hover:text-vd-accent"
          }`}
        >
          {t("common.shop")}
        </Link>
        <Link
          href="/about"
          className={`text-sm uppercase tracking-wider transition-colors ${
            currentPath === "/about"
              ? "text-vd-accent font-medium"
              : "text-vd-text hover:text-vd-accent"
          }`}
        >
          {t("common.about")}
        </Link>
        <Link
          href="/"
          className="text-sm uppercase tracking-wider text-vd-text hover:text-vd-accent transition-colors"
        >
          {t("common.contact")}
        </Link>
      </div>
    </>
  );
}
