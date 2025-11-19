import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/routing";
import {
  Button,
  Input,
  Form,
  List,
  AddToCartButton,
  Header,
} from "@/components";
import { CategoryKey } from "@/types/product";
import type { Category, Product } from "@/types/product";

export default async function Home() {
  const t = await getTranslations();

  const categories: (Category & { isImage?: boolean })[] = [
    {
      name: t("categories.women"),
      image: "👗",
      key: CategoryKey.Women,
      isImage: true,
    },
    {
      name: t("categories.men"),
      image: "👔",
      key: CategoryKey.Men,
      isImage: true,
    },
    {
      name: t("categories.teenagers"),
      image: "👜",
      key: CategoryKey.Teenagers,
      isImage: true,
    },
    {
      name: t("categories.kids"),
      image: "👠",
      key: CategoryKey.Kids,
      isImage: true,
    },
  ];

  const products: Product[] = [
    {
      id: 1,
      name: t("products.classicWhiteShirt"),
      price: "$89",
      image: "👕",
    },
    {
      id: 2,
      name: t("products.elegantDress"),
      price: "$129",
      image: "👗",
    },
    {
      id: 3,
      name: t("products.denimJacket"),
      price: "$149",
      image: "🧥",
    },
    {
      id: 4,
      name: t("products.summerShorts"),
      price: "$59",
      image: "🩳",
    },
  ];

  return (
    <div className="min-h-screen bg-white font-body">
      <Header currentPath="/" />

      <section className="relative overflow-hidden bg-vd-bg">
        <div className="container mx-auto px-6 py-24 md:py-32 max-w-[1400px]">
          <div className="max-w-3xl">
            <h1 className="font-heading text-6xl md:text-8xl text-vd-text mb-8 leading-[0.95] tracking-tight">
              {t("hero.title")}
            </h1>
            <p className="text-base md:text-lg text-vd-muted mb-12 leading-relaxed max-w-xl">
              {t("hero.description")}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/shop">
                <Button
                  variant="primary"
                  className="px-8 py-4 text-sm uppercase tracking-wider"
                >
                  {t("hero.shopNow")}
                </Button>
              </Link>
              <Link href="/shop">
                <Button
                  variant="secondary"
                  className="px-8 py-4 text-sm uppercase tracking-wider"
                >
                  {t("hero.browseCollection")}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-6 py-20 max-w-[1400px]">
        <div className="text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl text-vd-text mb-4 tracking-tight">
            {t("categories.title")}
          </h2>
          <p className="text-vd-muted text-sm uppercase tracking-wider">
            {t("categories.explore")}
          </p>
        </div>
        <List
          items={categories}
          getKey={(category) => category.key}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8"
          renderItem={(category) => (
            <Link href="/shop">
              <div className="group relative overflow-hidden cursor-pointer bg-white/80 backdrop-blur-sm rounded-lg border border-vd-border/20 hover:border-vd-accent/30 transition-all">
                <div className="aspect-3/4 flex items-center justify-center bg-linear-to-br from-vd-soft/50 to-vd-soft group-hover:from-vd-accent/5 group-hover:to-vd-accent/10 transition-colors relative overflow-hidden">
                  {category.key === CategoryKey.Women ? (
                    <Image
                      src="/WomenCategory.jpg"
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : category.key === CategoryKey.Men ? (
                    <Image
                      src="/MenCategory.webp"
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : category.key === CategoryKey.Teenagers ? (
                    <Image
                      src="/AcessoryCategory.webp"
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : category.key === CategoryKey.Kids ? (
                    <Image
                      src="/KidsClothing.jpg"
                      alt={category.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  ) : (
                    <span className="text-6xl opacity-30">
                      {category.image}
                    </span>
                  )}
                </div>
                <div className="py-4 text-center">
                  <h3 className="font-heading text-sm uppercase tracking-wider text-vd-text group-hover:text-vd-accent transition-colors">
                    {category.name}
                  </h3>
                </div>
              </div>
            </Link>
          )}
        />
      </section>

      {/* Featured Products */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-vd-text tracking-tight">
              {t("products.featured")}
            </h2>
            <Link
              href="/shop"
              className="text-sm uppercase tracking-wider text-vd-text hover:text-vd-accent transition-colors border-b border-vd-text pb-1"
            >
              {t("common.viewAll")}
            </Link>
          </div>
          <List
            items={products}
            getKey={(product, index) => product.id ?? index}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
            renderItem={(product) => (
              <div className="group cursor-pointer bg-white/80 backdrop-blur-sm rounded-lg border border-vd-border/20 hover:border-vd-accent/30 transition-all overflow-hidden">
                <Link href={`/product/${product.id}`}>
                  <div className="aspect-3/4 bg-linear-to-br from-vd-soft/50 to-vd-soft overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center text-8xl opacity-20 group-hover:opacity-30 transition-opacity">
                      {product.image}
                    </div>
                    <div className="absolute inset-0 bg-linear-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </Link>
                <div className="p-4 space-y-2">
                  <Link href={`/product/${product.id}`}>
                    <h3 className="font-heading text-base text-vd-text tracking-wide group-hover:text-vd-accent transition-colors">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between">
                    <span className="text-vd-muted text-sm font-medium">
                      {product.price}
                    </span>
                    <AddToCartButton product={product} />
                  </div>
                </div>
              </div>
            )}
          />
        </div>
      </section>

      <section className="bg-vd-bg py-20 border-y border-vd-border/20">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-vd-text mb-4 tracking-tight">
              {t("newsletter.title")}
            </h2>
            <p className="text-vd-muted mb-10 text-sm">
              {t("newsletter.description")}
            </p>
            <Form className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <Input
                  type="email"
                  placeholder={t("newsletter.placeholder")}
                  className="flex-1"
                />
                <Button
                  variant="primary"
                  className="whitespace-nowrap px-8 text-sm uppercase tracking-wider"
                >
                  {t("common.subscribe")}
                </Button>
              </div>
            </Form>
          </div>
        </div>
      </section>

      <footer className="bg-white border-t border-vd-border/20 py-16">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="font-heading text-lg uppercase tracking-wider text-vd-text mb-4 font-semibold">
                {t("header.title")}
              </h3>
              <p className="text-vd-muted text-xs leading-relaxed">
                {t("footer.description")}
              </p>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-vd-text mb-4 font-semibold">
                {t("footer.shop")}
              </h4>
              <ul className="space-y-3 text-xs text-vd-muted">
                <li>
                  <Link
                    href="/"
                    className="hover:text-vd-accent transition-colors"
                  >
                    {t("categories.women")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="hover:text-vd-accent transition-colors"
                  >
                    {t("categories.men")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="hover:text-vd-accent transition-colors"
                  >
                    {t("categories.teenagers")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="hover:text-vd-accent transition-colors"
                  >
                    {t("categories.kids")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-vd-text mb-4 font-semibold">
                {t("footer.company")}
              </h4>
              <ul className="space-y-3 text-xs text-vd-muted">
                <li>
                  <Link
                    href="/"
                    className="hover:text-vd-accent transition-colors"
                  >
                    {t("footer.aboutUs")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="hover:text-vd-accent transition-colors"
                  >
                    {t("common.contact")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="hover:text-vd-accent transition-colors"
                  >
                    {t("footer.shipping")}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/"
                    className="hover:text-vd-accent transition-colors"
                  >
                    {t("footer.returns")}
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs uppercase tracking-wider text-vd-text mb-4 font-semibold">
                {t("footer.connect")}
              </h4>
              <div className="flex gap-5">
                <Link
                  href="/"
                  className="text-vd-muted hover:text-vd-accent transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </Link>
                <Link
                  href="/"
                  className="text-vd-muted hover:text-vd-accent transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </Link>
                <Link
                  href="/"
                  className="text-vd-muted hover:text-vd-accent transition-colors"
                >
                  <svg
                    className="w-6 h-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          <div className="border-t border-vd-border/20 pt-8 text-center text-xs text-vd-muted">
            <p>{t("footer.copyright")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
