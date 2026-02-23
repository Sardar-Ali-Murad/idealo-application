import Header from "@/components/sections/header";
import CategoryBar from "@/components/sections/category-bar";
import HeroTeaser from "@/components/sections/hero-teaser";
import NewsletterCTA from "@/components/sections/newsletter-cta";
import BestsellersCarousel from "@/components/sections/bestsellers-carousel";
import RelatedCategories from "@/components/sections/related-categories";
import TrendingProducts from "@/components/sections/trending-products";
import FlightsDeals from "@/components/sections/flights-deals";
import TransparencyTrust from "@/components/sections/transparency-trust";
import Footer from "@/components/sections/footer";
import MobileBottomNav from "@/components/sections/mobile-bottom-nav";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* Sticky header */}
      <div className="sticky top-0 z-40 w-full shadow-sm">
        <Header />
        <CategoryBar />
      </div>

        {/* Main content with bottom padding for mobile nav */}
        <main className="pb-16 md:pb-0 overflow-x-hidden">
        <HeroTeaser />
        <NewsletterCTA />
        <BestsellersCarousel />
        <RelatedCategories />
        <TrendingProducts />
        <FlightsDeals />
        <TransparencyTrust />
        <Footer />
      </main>

      {/* Mobile-only bottom navigation */}
      <MobileBottomNav />
    </div>
  );
}
