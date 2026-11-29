import { MessageCircle, Share2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui";
import { TomoImage } from "@/components/ui/tomo-image";
import { getLocalizedText, type MenuItem } from "@/data/menu";
import { buildWhatsAppUrl } from "@/data/site";
import { formatPriceDA } from "@/lib/format";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { useAppStore } from "@/store/useAppStore";
import { useToastStore } from "@/store/useToastStore";

interface MenuItemDetailModalProps {
  item: MenuItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MenuItemDetailModal({
  item,
  open,
  onOpenChange,
}: MenuItemDetailModalProps) {
  const { t } = useTranslation();
  const locale = useAppStore((s) => s.locale);
  const showToast = useToastStore((s) => s.showToast);
  const isDesktop = useMediaQuery("(min-width: 768px)");

  if (!item) return null;

  const itemName = getLocalizedText(item.name, locale);
  const itemDesc = getLocalizedText(item.description, locale);
  const itemIngredients = getLocalizedText(item.ingredients, locale);
  const whatsAppHref = buildWhatsAppUrl(
    t("menu.whatsappItemPrefill", { name: itemName })
  );

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/menu/${item.slug}`;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${itemName} · Tomo`,
          text: itemDesc,
          url: shareUrl,
        });
        return;
      } catch (err) {
        // Ignore user-cancelled share sheets instead of reporting a copy
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
      }
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        showToast(t("menu.linkCopied"), "info");
      }
    } catch {
      // Clipboard may be blocked in restricted frames; fail silently
    }
  };

  const innerContent = (
    <div className="mt-3 space-y-4">
      <div className="relative overflow-hidden rounded-blob-card">
        <TomoImage
          src={item.image}
          alt={itemName}
          width={item.width}
          height={item.height}
          sizes="(max-width: 768px) 100vw, 480px"
          priority
          className="aspect-[16/10] w-full sm:aspect-[16/9]"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {item.tags.map((tag) => (
            <Badge key={tag} variant={tag}>
              {t(`tags.${tag}`)}
            </Badge>
          ))}
        </div>
        <span
          dir="ltr"
          className="font-display text-h3-mobile font-semibold tabular-nums text-primary"
        >
          {formatPriceDA(item.priceDA, locale)}
        </span>
      </div>

      <div className="rounded-card border border-border bg-surface p-3.5 sm:p-4">
        <p className="text-label uppercase text-accent">
          {t("menu.ingredientsLabel")}
        </p>
        <p className="mt-1 text-body-m text-primary">{itemIngredients}</p>
      </div>

      <div className="flex items-center gap-2 pt-1">
        <Button
          variant="ghost"
          size="icon"
          aria-label={t("menu.shareItem")}
          onClick={() => void handleShare()}
        >
          <Share2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
        </Button>

        <Button
          asChild
          size="lg"
          className="min-w-0 flex-1 px-4 text-body-s sm:px-7 sm:text-button"
        >
          <a href={whatsAppHref} target="_blank" rel="noopener noreferrer">
            <MessageCircle
              className="h-4 w-4 shrink-0 sm:h-5 sm:w-5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span className="truncate">{t("menu.askWhatsApp")}</span>
          </a>
        </Button>
      </div>
    </div>
  );

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent closeLabel={t("common.close")} className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{itemName}</DialogTitle>
            <DialogDescription>{itemDesc}</DialogDescription>
          </DialogHeader>
          {innerContent}
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" closeLabel={t("common.close")}>
        <SheetHeader>
          <SheetTitle>{itemName}</SheetTitle>
          <SheetDescription>{itemDesc}</SheetDescription>
        </SheetHeader>
        {innerContent}
      </SheetContent>
    </Sheet>
  );
}
