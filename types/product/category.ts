export const CategoryKey = {
  Women: "women",
  Men: "men",
  Teenagers: "teenagers",
  Kids: "kids",
} as const;

export type CategoryKeyType = (typeof CategoryKey)[keyof typeof CategoryKey];

export interface Category {
  name: string;
  image: string;
  key: string;
}
