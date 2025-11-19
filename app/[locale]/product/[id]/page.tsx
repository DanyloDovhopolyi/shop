import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/routing";
import { Header } from "@/components";
import { Button, List } from "@/components/ui";
import { AddToCartButton } from "@/components/cart";
import { CategoryKey } from "@/types/product";
import type { Product, CategoryKeyType } from "@/types/product";

interface ProductPageProps {
  params: Promise<{
    id: string;
    locale: string;
  }>;
}

// Extended product data for detail page
function getProductById(
  id: string,
  t: Awaited<ReturnType<typeof getTranslations>>
):
  | (Product & {
      category: CategoryKeyType;
      sizes?: string[];
      colors?: string[];
      sku?: string;
      description?: string;
      material?: string;
      care?: string;
    })
  | null {
  const products = [
    {
      id: 1,
      name: t("products.elegantDress"),
      price: "$129",
      image: "👗",
      category: CategoryKey.Women,
      sizes: ["xs", "s", "m", "l", "xl"],
      colors: ["Black", "Navy", "Burgundy"],
      sku: "WD-001",
      description: t("productDetail.descriptionText"),
      material: t("productDetail.materialText"),
      care: t("productDetail.careText"),
    },
    {
      id: 2,
      name: t("products.classicWhiteShirt"),
      price: "$89",
      image: "👕",
      category: CategoryKey.Women,
      sizes: ["xs", "s", "m", "l", "xl"],
      colors: ["White", "Cream", "Light Blue"],
      sku: "WS-002",
      description: t("productDetail.descriptionText"),
      material: t("productDetail.materialText"),
      care: t("productDetail.careText"),
    },
    {
      id: 3,
      name: "Floral Summer Dress",
      price: "$119",
      image: "💃",
      category: CategoryKey.Women,
      sizes: ["xs", "s", "m", "l", "xl"],
      colors: ["Floral Print", "Blue Print"],
      sku: "WD-003",
      description: t("productDetail.descriptionText"),
      material: t("productDetail.materialText"),
      care: t("productDetail.careText"),
    },
    {
      id: 4,
      name: t("products.denimJacket"),
      price: "$149",
      image: "🧥",
      category: CategoryKey.Women,
      sizes: ["xs", "s", "m", "l", "xl"],
      colors: ["Light Wash", "Dark Wash"],
      sku: "WJ-004",
      description: t("productDetail.descriptionText"),
      material: "100% Denim",
      care: t("productDetail.careText"),
    },
  ];

  const product = products.find((p) => p.id.toString() === id);
  return product || null;
}

function getRelatedProducts(
  t: Awaited<ReturnType<typeof getTranslations>>,
  currentId: string
): Product[] {
  const products = [
    { id: 1, name: t("products.elegantDress"), price: "$129", image: "👗" },
    { id: 2, name: t("products.classicWhiteShirt"), price: "$89", image: "👕" },
    { id: 3, name: "Floral Summer Dress", price: "$119", image: "💃" },
    { id: 4, name: t("products.denimJacket"), price: "$149", image: "🧥" },
  ];

  return products.filter((p) => p.id.toString() !== currentId).slice(0, 3);
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const t = await getTranslations();

  const product = getProductById(id, t);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(t, id);

  return (
    <div className="min-h-screen bg-white font-body">
      <Header />

      <div className="container mx-auto px-6 py-12 max-w-[1400px]">
        {/* Breadcrumb */}
        <div className="mb-8">
          <Link
            href="/shop"
            className="text-sm text-vd-muted hover:text-vd-accent transition-colors"
          >
            {t("productDetail.backToShop")}
          </Link>
        </div>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Product Image */}
          <div className="aspect-3/4 bg-vd-soft flex items-center justify-center rounded-lg overflow-hidden">
            <span className="text-[12rem] opacity-30">{product.image}</span>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <p className="text-xs uppercase tracking-wider text-vd-muted mb-2">
                {t(`categories.${product.category}`)}
              </p>
              <h1 className="font-heading text-4xl md:text-5xl text-vd-text mb-4 tracking-tight">
                {product.name}
              </h1>
              <p className="text-3xl text-vd-accent font-heading">
                {product.price}
              </p>
            </div>

            <div className="border-t border-vd-border/30 pt-6">
              <p className="text-base text-vd-muted leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Size Selection */}
            {product.sizes && (
              <div>
                <label className="block text-sm uppercase tracking-wider text-vd-text mb-3 font-medium">
                  {t("productDetail.selectSize")}
                </label>
                <div className="flex flex-wrap gap-3">
                  <List
                    items={product.sizes}
                    getKey={(size, index) => `${size}-${index}`}
                    renderItem={(size) => (
                      <button className="px-4 py-2 border border-vd-border/50 hover:border-vd-accent hover:text-vd-accent transition-colors text-sm uppercase tracking-wider">
                        {size.toUpperCase()}
                      </button>
                    )}
                  />
                </div>
              </div>
            )}

            {/* Color Selection */}
            {product.colors && (
              <div>
                <label className="block text-sm uppercase tracking-wider text-vd-text mb-3 font-medium">
                  {t("productDetail.selectColor")}
                </label>
                <div className="flex flex-wrap gap-3">
                  <List
                    items={product.colors}
                    getKey={(color, index) => `${color}-${index}`}
                    renderItem={(color) => (
                      <button className="px-4 py-2 border border-vd-border/50 hover:border-vd-accent hover:text-vd-accent transition-colors text-sm">
                        {color}
                      </button>
                    )}
                  />
                </div>
              </div>
            )}

            {/* Quantity */}
            <div>
              <label className="block text-sm uppercase tracking-wider text-vd-text mb-3 font-medium">
                {t("productDetail.quantity")}
              </label>
              <div className="flex items-center gap-3">
                <Button
                  variant="icon"
                  className="border border-vd-border/50 px-4"
                >
                  -
                </Button>
                <span className="text-vd-text font-medium min-w-8 text-center">
                  1
                </span>
                <Button
                  variant="icon"
                  className="border border-vd-border/50 px-4"
                >
                  +
                </Button>
              </div>
            </div>

            <div className="pt-4">
              <AddToCartButton product={product} variant="primary" />
            </div>

            <div className="flex items-center gap-2 text-sm text-vd-muted">
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
              {t("productDetail.inStock")}
            </div>

            <div className="border-t border-vd-border/30 pt-6 space-y-4">
              <h3 className="font-heading text-lg uppercase tracking-wider text-vd-text">
                {t("productDetail.details")}
              </h3>
              <div className="space-y-3 text-sm">
                {product.sku && (
                  <div className="flex justify-between">
                    <span className="text-vd-muted">
                      {t("productDetail.sku")}:
                    </span>
                    <span className="text-vd-text">{product.sku}</span>
                  </div>
                )}
                {product.material && (
                  <div className="flex justify-between">
                    <span className="text-vd-muted">
                      {t("productDetail.material")}:
                    </span>
                    <span className="text-vd-text">{product.material}</span>
                  </div>
                )}
                {product.care && (
                  <div className="flex flex-col gap-1">
                    <span className="text-vd-muted">
                      {t("productDetail.care")}:
                    </span>
                    <span className="text-vd-text text-xs">{product.care}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-vd-soft/30 p-4 rounded-lg space-y-2 text-sm">
              <p className="text-vd-text">
                ✓ {t("productDetail.freeShipping")}
              </p>
              <p className="text-vd-text">✓ {t("productDetail.returns")}</p>
            </div>
          </div>
        </div>

        <section>
          <h2 className="font-heading text-3xl text-vd-text mb-8 tracking-tight">
            {t("productDetail.relatedProducts")}
          </h2>
          <List
            items={relatedProducts}
            getKey={(product, index) => product.id ?? index}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
            renderItem={(product) => (
              <Link href={`/product/${product.id}`}>
                <div className="group cursor-pointer">
                  <div className="aspect-3/4 bg-vd-soft mb-4 overflow-hidden relative rounded-lg">
                    <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20 group-hover:opacity-30 transition-opacity">
                      {product.image}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-heading text-base text-vd-text tracking-wide group-hover:text-vd-accent transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-vd-muted text-sm font-medium">
                      {product.price}
                    </p>
                  </div>
                </div>
              </Link>
            )}
          />
        </section>
      </div>
    </div>
  );
}
