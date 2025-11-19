import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui";
import { Header } from "@/components";

export default async function ProductNotFound() {
  const t = await getTranslations();

  return (
    <div className="min-h-screen bg-white font-body">
      <Header />
      <div className="container mx-auto px-6 py-20 max-w-[1400px]">
        <div className="flex flex-col items-center justify-center text-center py-20">
          <span className="text-9xl mb-8">🔍</span>
          <h1 className="font-heading text-4xl md:text-5xl text-vd-text mb-4 tracking-tight">
            {t("productDetail.productNotFound")}
          </h1>
          <p className="text-vd-muted text-lg mb-8 max-w-md">
            {t("productDetail.productNotFoundDescription")}
          </p>
          <Link href="/shop">
            <Button
              variant="primary"
              className="px-8 py-4 text-sm uppercase tracking-wider"
            >
              {t("productDetail.backToShop")}
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
