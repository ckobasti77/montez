import Image from "next/image";
import { GlowButton } from "@/components/common/GlowButton";
import { PlaceholderVisual } from "@/components/common/PlaceholderVisual";

const banners = [
  {
    eyebrow: "Nova kolekcija",
    title: "SPRING / SUMMER\n2026",
    subtitle: "Novo poglavlje. Isti stav.",
    cta: "Istraži kolekciju",
    imageSrc: "/images/prolece-leto-kolekcija.avif",
  },
  {
    eyebrow: "Limited drop",
    title: "LIMITED EDITION\nDROP #7",
    subtitle: "Samo 200 primeraka. Ne propustite.",
    cta: "Saznaj više",
    imageSrc: "/images/limited-edition-drop-7.avif",
  },
];

export function PromoBanners() {
  return (
    <section className="relative mx-auto w-full max-w-[1760px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-16">
      <div className="grid gap-4 lg:grid-cols-2 xl:gap-5">
        {banners.map((banner) => (
          <article
            key={banner.title}
            className="group relative isolate min-h-[320px] overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] shadow-[0_26px_90px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition duration-300 hover:border-[#D4AF37]/40 hover:shadow-[0_30px_110px_rgba(0,0,0,0.48),0_0_42px_rgba(139,92,246,0.18)]"
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_42%,rgba(139,92,246,0.34),transparent_30%),radial-gradient(circle_at_26%_12%,rgba(59,130,246,0.16),transparent_28%),linear-gradient(125deg,rgba(255,255,255,0.05),transparent_32%,rgba(212,175,55,0.08))]" />
            <div className="absolute right-[-9rem] top-[-8rem] h-72 w-72 rounded-full border border-violet-300/20 shadow-[0_0_70px_rgba(139,92,246,0.3)]" />
            <div className="absolute bottom-8 left-[42%] h-px w-64 rotate-[-26deg] bg-gradient-to-r from-transparent via-violet-300/70 to-[#F5D76E]/55" />

            <div className="relative grid h-full min-h-[320px] gap-6 p-5 sm:p-7 md:grid-cols-[0.92fr_1.08fr] md:items-center lg:p-8">
              <div className="z-10 flex h-full flex-col items-start justify-center">
                <p className="flex items-center gap-2 font-tech text-[0.68rem] font-bold uppercase tracking-[0.16em] text-[#F5D76E]/85">
                  <span className="size-2 rounded-full bg-[#F5D76E] shadow-[0_0_16px_rgba(245,215,110,0.75)]" />
                  {banner.eyebrow}
                </p>
                <h3 className="mt-7 whitespace-pre-line font-display text-3xl font-black uppercase leading-tight tracking-[0.02em] text-white sm:text-4xl">
                  {banner.title}
                </h3>
                <p className="mt-5 text-sm leading-6 text-[#A8A8B8] sm:text-base">
                  {banner.subtitle}
                </p>
                <GlowButton href="#bestsellers" compact className="mt-8">
                  {banner.cta}
                </GlowButton>
              </div>

              {banner.imageSrc ? (
                <div className="relative min-h-56 w-full overflow-hidden rounded-xl border border-white/10 shadow-[0_0_30px_rgba(139,92,246,0.12)] md:h-[260px] lg:h-[280px]">
                  <Image
                    src={banner.imageSrc}
                    alt={banner.title.replace("\n", " ")}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050509]/80 via-transparent to-transparent" />
                  <div className="absolute inset-0 bg-violet-900/10 mix-blend-overlay" />
                </div>
              ) : (
                <PlaceholderVisual
                  label={banner.eyebrow}
                  type="banner"
                  className="min-h-56 rounded-xl md:h-[260px] lg:h-[280px]"
                />
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
