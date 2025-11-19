import { getRequestConfig } from "next-intl/server";
import { routing } from "./i18n/routing";
import { Locale, type Locale as LocaleType } from "@/types/i18n";

const isValidLocale = (locale: string | undefined): locale is LocaleType => {
  return locale === Locale.EN || locale === Locale.UK;
};

export default getRequestConfig(async ({ requestLocale }) => {
  let locale = await requestLocale;

  if (!locale || !isValidLocale(locale)) {
    locale = routing.defaultLocale;
  }

  return {
    locale,
    messages: (await import(`./messages/${locale}.json`)).default,
  };
});
