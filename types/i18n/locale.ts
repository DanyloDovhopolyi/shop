export const Locale = {
  EN: "en",
  UK: "uk",
} as const;

export type Locale = (typeof Locale)[keyof typeof Locale];

export interface LocaleConfig {
  locale: Locale;
  label: string;
  flag?: string;
}
