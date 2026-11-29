import { useTranslation } from "react-i18next";
import { TomoStorefrontIllustration } from "@/components/brand/TomoIllustrations";
import { PrivateEventsSection } from "@/components/home/PrivateEventsSection";
import { VisitSection } from "@/components/home/VisitSection";
import { usePageTitle } from "@/lib/usePageTitle";

export default function ContactPage() {
  const { t } = useTranslation();
  usePageTitle(t("pages.contactTitle"));

  return (
    <div className="pb-8">
      <section className="container pt-8 pb-2">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="text-label uppercase text-accent">
              {t("contact.eyebrow")}
            </p>
            <h1 className="font-display text-h1-mobile text-primary md:text-h1-desktop">
              {t("contact.title")}
            </h1>
            <p className="text-body-l text-secondary">{t("contact.subtitle")}</p>
          </div>

          <TomoStorefrontIllustration className="h-36 w-52 shrink-0 self-center sm:self-auto" />
        </div>
      </section>

      <VisitSection />
      <PrivateEventsSection />
    </div>
  );
}
