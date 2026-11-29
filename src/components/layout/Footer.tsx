import {
  ArrowRight,
  Clock,
  Instagram,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { TomoLogo } from "@/components/brand/TomoLogo";
import { Badge } from "@/components/ui";
import {
  buildWhatsAppUrl,
  getDefaultWhatsAppGreeting,
  SITE_INFO,
} from "@/data/site";
import { useAppStore } from "@/store/useAppStore";

export function Footer() {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);

  const whatsappHref = buildWhatsAppUrl(getDefaultWhatsAppGreeting(locale));

  return (
    <footer className="relative z-10 border-t border-border bg-surface pb-24 pt-12 text-primary md:pb-12">
      <div className="container space-y-10">
        <div className="grid gap-8 md:grid-cols-12">
          {/* Brand with original Tomo logo & Demo Concept Note */}
          <div className="space-y-4 md:col-span-4">
            <TomoLogo variant="full" />
            <p className="max-w-xs text-body-m text-secondary">
              {t("footer.about")}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral">{t("brand.demoBadge")}</Badge>
            </div>
            <p className="text-body-s text-secondary">{t("footer.demoConcept")}</p>
          </div>

          {/* Address & Contact */}
          <div className="space-y-3 md:col-span-3">
            <h2 className="flex items-center gap-1.5 text-label uppercase text-accent">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{t("footer.visitTitle")}</span>
            </h2>
            <p className="text-body-m font-medium text-primary">
              {SITE_INFO.address[locale]}
            </p>
            <div className="flex flex-col gap-1.5 pt-1">
              <a
                href={SITE_INFO.phoneHref}
                className="group inline-flex min-h-[44px] items-center gap-2.5 text-body-m font-medium text-primary underline-offset-4 hover:text-accent hover:underline"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-bg text-accent shadow-cocoa-sm transition-transform duration-fast group-hover:scale-105">
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span dir="ltr" className="min-w-0 truncate">
                  {SITE_INFO.phoneDisplay}
                </span>
              </a>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2.5 text-body-m font-medium text-primary underline-offset-4 hover:text-accent hover:underline"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-bg text-accent shadow-cocoa-sm transition-transform duration-fast group-hover:scale-105">
                  <MessageCircle
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <span className="min-w-0">{t("footer.whatsappCta")}</span>
              </a>
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-2.5 text-body-m font-medium text-primary underline-offset-4 hover:text-accent hover:underline"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-pill bg-bg text-accent shadow-cocoa-sm transition-transform duration-fast group-hover:scale-105">
                  <Instagram
                    className="h-4 w-4 shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>
                <span dir="ltr" className="min-w-0 break-all">
                  {SITE_INFO.instagramHandle}
                </span>
              </a>
            </div>
          </div>

          {/* Opening Hours */}
          <div className="space-y-3 md:col-span-3">
            <h2 className="flex items-center gap-1.5 text-label uppercase text-accent">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{t("footer.hoursTitle")}</span>
            </h2>
            <dl className="divide-y divide-border text-body-s">
              {SITE_INFO.hours.map((row) => (
                <div
                  key={row.id}
                  className="flex items-center justify-between gap-4 py-2"
                >
                  <dt className="text-secondary">{t(`footer.${row.id}`)}</dt>
                  <dd dir="ltr" className="font-semibold tabular-nums text-primary">
                    {row.hours}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4 md:col-span-2">
            <h2 className="text-label uppercase text-accent">
              {t("footer.linksTitle")}
            </h2>
            <ul className="space-y-1 text-body-m">
              {[
                { to: "/", key: "nav.home" },
                { to: "/menu", key: "nav.menu" },
                { to: "/contact", key: "nav.contact" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group inline-flex min-h-[44px] items-center gap-1.5 text-primary hover:text-accent"
                  >
                    <span>{t(link.key)}</span>
                    <ArrowRight
                      className="rtl-flip h-3.5 w-3.5 opacity-0 transition-[opacity,transform] duration-fast group-hover:translate-x-0.5 group-hover:opacity-100"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <hr className="tomo-divider" />

        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p className="text-caption font-medium text-primary">
            {t("footer.copyright")}
          </p>
          <p className="text-caption text-secondary">{t("brand.location")}</p>
        </div>
      </div>
    </footer>
  );
}
