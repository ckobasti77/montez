import { BenefitStrip } from "@/components/home/BenefitStrip";
import { BestsellersSection } from "@/components/home/BestsellersSection";
import { BrandStorySection } from "@/components/home/BrandStorySection";
import { FeaturedProductsSection } from "@/components/home/FeaturedProductsSection";
import { Footer } from "@/components/home/Footer";
import { HeroSection } from "@/components/home/HeroSection";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { PromoBanners } from "@/components/home/PromoBanners";
import { ReviewsSection } from "@/components/home/ReviewsSection";
import { Navbar } from "@/components/layout/Navbar";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#050509] text-white">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_16%_6%,rgba(139,92,246,0.14),transparent_30%),radial-gradient(circle_at_86%_12%,rgba(59,130,246,0.12),transparent_28%),radial-gradient(circle_at_52%_58%,rgba(168,85,247,0.11),transparent_34%),linear-gradient(180deg,#020204_0%,#050509_18%,#080810_46%,#050509_100%)]" />
      <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.024)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.024)_1px,transparent_1px)] bg-[size:118px_118px] opacity-20" />
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.45)_78%,rgba(0,0,0,0.76)_100%)]" />

      <div className="relative z-10">
        <Navbar />
        <HeroSection />
        <FeaturedProductsSection />
        <PromoBanners />
        <BestsellersSection />
        <BrandStorySection />
        <ReviewsSection />
        <NewsletterSection />
        <Footer />
        <BenefitStrip />
      </div>
    </main>
  );
}
