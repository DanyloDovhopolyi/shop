import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/routing";
import { Button, List } from "@/components/ui";
import { Header } from "@/components";

export default async function AboutPage() {
  const t = await getTranslations();

  const values = [
    {
      id: "quality",
      icon: "🧵",
      title: t("about.values.quality.title"),
      description: t("about.values.quality.description"),
    },
    {
      id: "customer",
      icon: "✨",
      title: t("about.values.customer.title"),
      description: t("about.values.customer.description"),
    },
    {
      id: "sustainability",
      icon: "💝",
      title: t("about.values.sustainability.title"),
      description: t("about.values.sustainability.description"),
    },
    {
      id: "innovation",
      icon: "👤",
      title: t("about.values.innovation.title"),
      description: t("about.values.innovation.description"),
    },
  ];

  return (
    <div className="min-h-screen bg-white font-body">
      <Header currentPath="/about" />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-vd-bg border-b border-vd-border/20">
        <div className="container mx-auto px-6 py-24 md:py-32 max-w-[1400px]">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-vd-muted mb-6">
              {t("about.hero.subtitle")}
            </p>
            <h1 className="font-heading text-5xl md:text-7xl text-vd-text mb-6 leading-tight tracking-tight">
              {t("about.hero.title")}
            </h1>
            <p className="text-base md:text-lg text-vd-muted max-w-2xl mx-auto leading-relaxed">
              {t("about.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="max-w-4xl mx-auto">
            <h2 className="font-heading text-3xl md:text-5xl text-vd-text mb-12 tracking-tight text-center">
              {t("about.story.title")}
            </h2>
            <div className="space-y-8 text-vd-muted leading-relaxed">
              <p className="text-base md:text-lg first-letter:text-6xl first-letter:font-heading first-letter:text-vd-accent first-letter:float-left first-letter:mr-3 first-letter:leading-none first-letter:mt-1">
                {t("about.story.paragraph1")}
              </p>
              <p className="text-base md:text-lg">
                {t("about.story.paragraph2")}
              </p>
              <p className="text-base md:text-lg">
                {t("about.story.paragraph3")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-vd-soft/30 py-20 border-y border-vd-border/20">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-4xl text-vd-text mb-6 tracking-tight">
              {t("about.mission.title")}
            </h2>
            <p className="text-lg md:text-xl text-vd-muted leading-relaxed">
              {t("about.mission.description")}
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="text-center mb-16">
            <h2 className="font-heading text-3xl md:text-5xl text-vd-text mb-4 tracking-tight">
              {t("about.values.title")}
            </h2>
          </div>
          <List
            items={values}
            getKey={(value) => value.id}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            renderItem={(value) => (
              <div className="group text-center p-8 bg-white border border-vd-border/20 rounded-lg hover:border-vd-accent/30 transition-all hover:shadow-vd-soft">
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">
                  {value.icon}
                </div>
                <h3 className="font-heading text-lg uppercase tracking-wider text-vd-text mb-4 font-semibold">
                  {value.title}
                </h3>
                <p className="text-sm text-vd-muted leading-relaxed">
                  {value.description}
                </p>
              </div>
            )}
          />
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-vd-bg py-20 border-y border-vd-border/20">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-5xl text-vd-text mb-4 tracking-tight">
              {t("about.team.title")}
            </h2>
            <p className="text-base text-vd-muted">
              {t("about.team.description")}
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-32 bg-white">
        <div className="container mx-auto px-6 max-w-[1400px]">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-3xl md:text-5xl text-vd-text mb-6 tracking-tight">
              {t("about.cta.title")}
            </h2>
            <p className="text-base md:text-lg text-vd-muted mb-10 leading-relaxed">
              {t("about.cta.description")}
            </p>
            <Link href="/shop">
              <Button
                variant="primary"
                className="px-12 py-4 text-sm uppercase tracking-wider"
              >
                {t("about.cta.button")}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
