import { ArrowRight, BookOpen, Quote } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { IconScoutIcon } from "@/components/brand/TomoIllustrations";
import { Button, Card } from "@/components/ui";
import { Reveal } from "@/components/ui/reveal";
import { TomoImage } from "@/components/ui/tomo-image";

export function StorySection() {
  const { t } = useTranslation();

  return (
    <section className="container py-10 md:py-14">
      <Reveal className="grid items-center gap-8 md:grid-cols-12 md:gap-10">
        {/* Clean Story Photo */}
        <div className="md:col-span-5">
          <div className="overflow-hidden rounded-blob-card shadow-cocoa-md">
            <TomoImage
              src="/images/tomo/modern-interior.jpg"
              alt={t("home.story.founderAlt")}
              width={1200}
              height={1600}
              sizes="(max-width: 768px) 100vw, 40vw"
              className="aspect-[4/5] w-full"
            />
          </div>
        </div>

        {/* Story & Quote */}
        <div className="space-y-6 md:col-span-7">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-label uppercase text-accent">
              <BookOpen className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{t("home.story.eyebrow")}</span>
            </p>
            <h2 className="font-display text-h1-mobile text-primary md:text-h2-desktop">
              {t("home.story.title")}
            </h2>
            <p className="text-body-l text-secondary">
              {t("home.story.paragraph")}
            </p>
          </div>

          <Card radius="sheet" className="relative p-6">
            <Quote
              className="mb-3 h-6 w-6 text-accent/70"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <p className="font-display text-h4-mobile italic text-primary">
              {t("home.story.founderQuote")}
            </p>
            <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-4">
              <div>
                <p className="font-display text-body-m font-semibold text-primary">
                  {t("home.story.founderName")}
                </p>
                <p className="text-caption text-secondary">
                  {t("home.story.founderRole")}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-bg shadow-cocoa-sm">
                  <IconScoutIcon name="grinder" size={24} />
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border bg-bg shadow-cocoa-sm">
                  <IconScoutIcon name="coffee-bag" size={24} />
                </span>
              </div>
            </div>
          </Card>

          <Button asChild variant="ghost" size="lg" className="group w-full sm:w-auto">
            <Link to="/menu">
              <span>{t("home.hero.ctaPrimary")}</span>
              <ArrowRight
                className="rtl-flip h-4 w-4 transition-transform duration-fast group-hover:translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>
      </Reveal>
    </section>
  );
}
