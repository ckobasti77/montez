import Image from "next/image";
import { CategoryDock } from "@/components/home/CategoryDock";
import { HeroContent } from "@/components/home/HeroContent";
import { PromoCards } from "@/components/home/PromoCards";
import { TrustBadges } from "@/components/home/TrustBadges";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(circle_at_68%_18%,rgba(245,215,110,0.12),transparent_17%),radial-gradient(circle_at_42%_34%,rgba(212,175,55,0.06),transparent_22%),linear-gradient(115deg,transparent_0%,transparent_46%,rgba(245,215,110,0.055)_49%,transparent_54%)]" />
      <div className="pointer-events-none absolute inset-x-0 top-[390px] z-0 h-[520px] opacity-85 sm:top-[330px] sm:h-[640px] lg:inset-y-0 lg:left-auto lg:right-0 lg:top-0 lg:h-auto lg:w-[65%] lg:opacity-100 2xl:w-[67%]">
        <Image
          src="/images/hero-showcase.avif"
          alt="Futuristički prikaz Monte Z majice, duksa, parfema, sata i torbice"
          fill
          priority
          sizes="(min-width: 1536px) 67vw, (min-width: 1024px) 65vw, 100vw"
          className="object-cover object-[63%_center] lg:object-right"
        />
        <div className="absolute inset-y-0 left-0 hidden w-[34%] bg-gradient-to-r from-[#050509] via-[#050509]/76 to-transparent lg:block" />
        <div className="absolute inset-x-0 top-0 h-52 bg-gradient-to-b from-[#050509] via-[#050509]/62 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-[#050509] via-[#050509]/78 to-transparent" />
        <div className="absolute inset-y-0 right-0 w-40 bg-gradient-to-l from-[#050509]/76 to-transparent" />
        <div className="absolute right-[8%] top-[18%] hidden h-px w-80 rotate-[-18deg] bg-gradient-to-r from-transparent via-[#F5D76E]/60 to-transparent shadow-[0_0_22px_rgba(245,215,110,0.34)] lg:block" />
        <div className="absolute right-[17%] top-[24%] hidden size-40 rounded-full border border-[#D4AF37]/18 shadow-[0_0_48px_rgba(212,175,55,0.12)] lg:block" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-[1680px] flex-col px-4 sm:px-6 lg:px-10 xl:px-16">
        <div className="grid flex-1 items-start lg:grid-cols-[0.46fr_0.54fr] lg:items-center">
          <div className="pt-8 sm:pt-14 lg:w-[760px] lg:pt-5 2xl:pt-7">
            <HeroContent />
            <TrustBadges />
          </div>
          <div className="min-h-[420px] sm:min-h-[500px] lg:min-h-0" />
        </div>

        <div className="grid gap-5 pb-8 sm:pb-10 lg:grid-cols-[0.46fr_0.54fr] lg:pb-9 xl:gap-6">
          <CategoryDock />
          <PromoCards />
        </div>
      </div>
    </section>
  );
}
