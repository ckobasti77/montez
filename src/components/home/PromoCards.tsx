import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { promoCards } from "@/data/promoCards";

export function PromoCards() {
  return (
    <section
      aria-label="Promocije"
      className="grid min-w-0 gap-4 md:grid-cols-3"
    >
      {promoCards.map((card) => (
        <Link
          key={card.title}
          href={card.href}
          className={`group relative min-h-[154px] overflow-hidden rounded-2xl border border-white/12 bg-gradient-to-br ${card.gradient} p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_60px_rgba(0,0,0,0.35)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/42 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_60px_rgba(0,0,0,0.35),0_0_24px_rgba(212,175,55,0.1)]`}
        >
          <Image
            src={card.imageSrc || "/images/hero-showcase.avif"}
            alt=""
            fill
            sizes="(min-width: 768px) 30vw, 100vw"
            className={`object-cover ${card.imagePosition} opacity-[0.42] saturate-125 transition duration-500 group-hover:scale-105 group-hover:opacity-[0.55]`}
          />
          <span className="absolute inset-0 bg-gradient-to-r from-black/72 via-black/46 to-black/12" />
          <span className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-white/[0.04]" />
          <span className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#F5D76E]/42 to-transparent opacity-70" />
          <span
            className={`absolute right-5 top-5 size-24 rounded-full ${card.accent} opacity-20 blur-2xl transition group-hover:opacity-30`}
          />
          <span className="absolute -right-8 bottom-0 h-28 w-36 rotate-[-18deg] rounded-[2rem] border border-[#D4AF37]/18 bg-white/[0.045] shadow-[0_0_34px_rgba(139,92,246,0.18),0_0_18px_rgba(212,175,55,0.08)] transition group-hover:translate-x-[-6px] group-hover:rotate-[-14deg]" />
          <span className="absolute bottom-6 right-8 h-16 w-1 rounded-full bg-[#F5D76E]/55 shadow-[0_0_22px_rgba(245,215,110,0.28)]" />

          <span className="relative z-10 block font-tech text-sm font-semibold uppercase tracking-[0.04em] text-[#F5D76E]/70">
            {card.eyebrow}
          </span>
          <span className="relative z-10 mt-4 block max-w-[210px] font-tech text-[1.35rem] font-bold uppercase leading-[1.08] tracking-[0.02em] text-white">
            {card.title}
          </span>
          <span className="relative z-10 mt-6 inline-flex items-center gap-3 font-tech text-sm font-semibold uppercase tracking-[0.04em] text-white/72 transition group-hover:text-[#F5D76E]">
            {card.action}
            <ArrowRight className="size-4 text-[#F5D76E]/70 transition group-hover:translate-x-1 group-hover:text-[#F5D76E]" />
          </span>
        </Link>
      ))}
    </section>
  );
}
