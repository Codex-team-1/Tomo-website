import { useTranslation } from "react-i18next";
import { FeaturedCarousel } from "@/components/home/FeaturedCarousel";
import { GallerySection } from "@/components/home/GallerySection";
import { HeroSection } from "@/components/home/HeroSection";
import { KineticTicker } from "@/components/home/KineticTicker";
import { PrivateEventsSection } from "@/components/home/PrivateEventsSection";
import { StorySection } from "@/components/home/StorySection";
import { VisitSection } from "@/components/home/VisitSection";
import { usePageTitle } from "@/lib/usePageTitle";

export default function HomePage() {
  const { t } = useTranslation();
  usePageTitle(t("pages.homeTitle"));

  return (
    <div className="pb-6">
      <HeroSection />
      <KineticTicker />
      <FeaturedCarousel />
      <GallerySection />
      <div className="container">
        <hr className="tomo-divider" />
      </div>
      <StorySection />
      <PrivateEventsSection />
      <VisitSection />
    </div>
  );
}
