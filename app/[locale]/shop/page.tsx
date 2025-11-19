import { getTranslations } from "next-intl/server";
import ShopClient from "./ShopClient";
import { Header } from "@/components";
import { CategoryKey } from "@/types/product";
import type { Product, Category, CategoryKeyType } from "@/types/product";

function getProducts(
  t: Awaited<ReturnType<typeof getTranslations>>
): (Product & { category: CategoryKeyType })[] {
  return [
    {
      id: 1,
      name: t("products.elegantDress"),
      price: "$129",
      image: "👗",
      category: CategoryKey.Women,
    },
    {
      id: 2,
      name: t("products.classicWhiteShirt"),
      price: "$89",
      image: "👕",
      category: CategoryKey.Women,
    },
    {
      id: 3,
      name: "Floral Summer Dress",
      price: "$119",
      image: "💃",
      category: CategoryKey.Women,
    },
    {
      id: 4,
      name: "Casual Blouse",
      price: "$69",
      image: "👚",
      category: CategoryKey.Women,
    },
    {
      id: 5,
      name: "Wide Leg Pants",
      price: "$99",
      image: "👖",
      category: CategoryKey.Women,
    },
    {
      id: 6,
      name: "Knit Sweater",
      price: "$109",
      image: "🧶",
      category: CategoryKey.Women,
    },
    {
      id: 7,
      name: t("products.denimJacket"),
      price: "$149",
      image: "🧥",
      category: CategoryKey.Men,
    },
    {
      id: 8,
      name: "Classic Suit",
      price: "$299",
      image: "🤵",
      category: CategoryKey.Men,
    },
    {
      id: 9,
      name: "Polo Shirt",
      price: "$79",
      image: "👔",
      category: CategoryKey.Men,
    },
    {
      id: 10,
      name: t("products.summerShorts"),
      price: "$59",
      image: "🩳",
      category: CategoryKey.Men,
    },
    {
      id: 11,
      name: "Chinos",
      price: "$89",
      image: "👖",
      category: CategoryKey.Men,
    },
    {
      id: 12,
      name: "Hoodie",
      price: "$89",
      image: "🧥",
      category: CategoryKey.Men,
    },
    // Teenagers
    {
      id: 13,
      name: "Leather Handbag",
      price: "$199",
      image: "👜",
      category: CategoryKey.Teenagers,
    },
    {
      id: 14,
      name: "Designer Watch",
      price: "$399",
      image: "⌚",
      category: CategoryKey.Teenagers,
    },
    {
      id: 15,
      name: "Sunglasses",
      price: "$149",
      image: "🕶️",
      category: CategoryKey.Teenagers,
    },
    {
      id: 16,
      name: "Leather Belt",
      price: "$79",
      image: "👔",
      category: CategoryKey.Teenagers,
    },
    // Kids
    {
      id: 17,
      name: "High Heels",
      price: "$129",
      image: "👠",
      category: CategoryKey.Kids,
    },
    {
      id: 18,
      name: "Sneakers",
      price: "$99",
      image: "👟",
      category: CategoryKey.Kids,
    },
    {
      id: 19,
      name: "Boots",
      price: "$179",
      image: "👢",
      category: CategoryKey.Kids,
    },
    {
      id: 20,
      name: "Sandals",
      price: "$59",
      image: "🩴",
      category: CategoryKey.Kids,
    },
  ];
}

function getCategories(
  t: Awaited<ReturnType<typeof getTranslations>>
): Category[] {
  return [
    { name: t("categories.women"), image: "👗", key: CategoryKey.Women },
    { name: t("categories.men"), image: "👔", key: CategoryKey.Men },
    {
      name: t("categories.teenagers"),
      image: "👜",
      key: CategoryKey.Teenagers,
    },
    { name: t("categories.kids"), image: "👠", key: CategoryKey.Kids },
  ];
}

export default async function ShopPage() {
  const t = await getTranslations();

  const products = getProducts(t);
  const categories = getCategories(t);

  return (
    <div className="min-h-screen bg-vd-bg font-body">
      <Header currentPath="/shop" />
      <ShopClient products={products} categories={categories} />
    </div>
  );
}
