import { BadgeCheck, ChevronLeft, ChevronRight, Star } from "lucide-react";
import { GlowButton } from "@/components/common/GlowButton";
import { SectionHeader } from "@/components/common/SectionHeader";
import { reviews } from "@/data/reviews";

export function ReviewsSection() {
  return (
    <section className="relative mx-auto w-full max-w-[1760px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-16">
      <SectionHeader
        title="ŠTA KAŽU NAŠI KUPCI"
        action={
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 sm:flex">
              <button
                type="button"
                aria-label="Prethodna recenzija"
                className="flex size-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-black/35 text-[#F5D76E] transition hover:border-[#F5D76E]/70 hover:bg-[#D4AF37]/10"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                aria-label="Sledeća recenzija"
                className="flex size-11 items-center justify-center rounded-xl border border-[#D4AF37]/35 bg-black/35 text-[#F5D76E] transition hover:border-[#F5D76E]/70 hover:bg-[#D4AF37]/10"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
            <GlowButton href="#reviews" compact>
              Pogledaj sve recenzije
            </GlowButton>
          </div>
        }
      />

      <div id="reviews" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reviews.map((review, reviewIndex) => (
          <article
            key={review.id}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_24px_86px_rgba(0,0,0,0.38),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-violet-300/40 hover:bg-white/[0.055] hover:shadow-[0_28px_95px_rgba(0,0,0,0.44),0_0_34px_rgba(139,92,246,0.18)] sm:p-6"
          >
            <div className="absolute right-0 top-0 h-28 w-28 bg-violet-500/12 blur-3xl" />
            <div className="relative flex gap-1 text-violet-300 drop-shadow-[0_0_12px_rgba(168,85,247,0.75)]">
              {Array.from({ length: review.stars }).map((_, index) => (
                <Star key={`${review.id}-${index}`} className="size-5 fill-current" />
              ))}
            </div>
            <p className="relative mt-5 min-h-24 text-sm leading-7 text-[#DCDCE8]/88 sm:text-base">
              {review.text}
            </p>
            <div className="relative mt-7 flex flex-wrap items-center gap-3">
              <div className="flex size-12 items-center justify-center rounded-full border border-white/15 bg-[radial-gradient(circle_at_42%_30%,rgba(245,215,110,0.35),rgba(139,92,246,0.22)_42%,rgba(8,8,14,0.95))] font-tech text-sm font-bold text-white shadow-[0_0_22px_rgba(139,92,246,0.2)]">
                {reviewIndex + 1}
              </div>
              <p className="font-tech text-sm font-bold text-white">{review.name}</p>
              <span className="inline-flex items-center gap-1 rounded-md border border-violet-300/20 bg-violet-500/18 px-2 py-1 font-tech text-[0.58rem] font-bold uppercase tracking-[0.08em] text-violet-100">
                <BadgeCheck className="size-3 text-[#F5D76E]" />
                {review.badge}
              </span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
