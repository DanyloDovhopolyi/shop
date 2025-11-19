import type { CategoryKey } from "./category";

export interface Product {
  name: string;
  price: string;
  image: string;
  id?: string | number;
  category?: CategoryKey;
}
