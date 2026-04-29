import Image from "next/image";
import { BadgeCheck, Gem, Zap } from "lucide-react";

const features = [
  {
    icon: Gem,
    title: "Premium materijali",
    subtitle: "Pažljivo birani",
  },
  {
    icon: Zap,
    title: "Bez kompromisa",
    subtitle: "12+ tačaka kontrole",
  },
  {
    icon: BadgeCheck,
    title: "Limitirane kolekcije",
    subtitle: "Ekskluzivni dropovi",
  },
];

export function BrandStorySection() {
  return (
    <section className="relative mx-auto w-full max-w-[1760px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-16">
      <div className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_28px_100px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-7 lg:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(139,92,246,0.28),transparent_30%),radial-gradient(circle_at_10%_90%,rgba(59,130,246,0.12),transparent_34%),linear-gradient(135deg,rgba(212,175,55,0.06),transparent_28%,rgba(255,255,255,0.035))]" />
        <div className="absolute right-[32%] top-8 h-44 w-px rotate-[38deg] bg-gradient-to-b from-transparent via-[#F5D76E]/55 to-transparent" />
        <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <h2 className="font-display text-3xl font-black uppercase leading-tight tracking-[0.02em] text-white sm:text-4xl lg:text-5xl">
              NAŠA PRIČA. NAŠ KVALITET.
            </h2>
            <p className="mt-5 max-w-3xl text-sm leading-7 text-[#C8C8D6]/85 sm:text-base">
              MONTEZ nije samo brend. To je stav, disciplina i posvećenost
              detaljima. Svaki komad nastaje uz preciznost, kvalitetne
              materijale i bez kompromisa. Jer kvalitet se ne vidi na prvi
              pogled, već se oseća pri svakom nošenju.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.title}
                    className="group rounded-xl border border-[#D4AF37]/25 bg-black/28 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition hover:border-[#F5D76E]/50 hover:bg-white/[0.05]"
                  >
                    <div className="flex items-center gap-3">
                      <Icon className="size-8 shrink-0 text-violet-200 drop-shadow-[0_0_16px_rgba(168,85,247,0.55)] transition group-hover:text-[#F5D76E]" />
                      <div>
                        <p className="font-tech text-[0.7rem] font-bold uppercase tracking-[0.09em] text-white">
                          {feature.title}
                        </p>
                        <p className="mt-1 text-xs text-[#A8A8B8]">
                          {feature.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="group relative min-h-[300px] w-full overflow-hidden rounded-xl border border-white/10 shadow-[0_0_40px_rgba(139,92,246,0.12)] transition-colors duration-500 hover:border-[#D4AF37]/30 sm:min-h-[360px] lg:min-h-[420px]">
            <Image
              src="/images/nasa-prica-nas-kvalitet.avif"
              alt="Montez kvalitet materijala"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Zatamnjenje i ljubičasti overlay za bolji blend sa tamnom luxury temom */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#050509]/90 via-[#050509]/20 to-transparent" />
            <div className="absolute inset-0 bg-violet-900/10 mix-blend-overlay" />
            
            {/* Zlatni detalj na hover */}
            <div className="absolute bottom-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#F5D76E]/60 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            
            <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <div>
                <p className="font-tech text-[0.65rem] font-bold uppercase tracking-[0.18em] text-[#F5D76E]/90">
                  MONTEZ atelier
                </p>
                <p className="mt-1 text-[0.65rem] uppercase tracking-[0.12em] text-white/60">
                  Material detail
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
