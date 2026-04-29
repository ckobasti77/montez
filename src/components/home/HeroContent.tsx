"use client";

import { Sparkles } from "lucide-react";
import { motion } from "motion/react";
import { HeroActions } from "@/components/home/HeroActions";

export function HeroContent() {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.7,
            ease: [0.22, 1, 0.36, 1],
            delay: 0.12,
            when: "beforeChildren",
            staggerChildren: 0.08,
          },
        },
      }}
      className="max-w-[760px]"
    >
      <motion.div
        variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
        className="inline-flex items-center gap-3 rounded-2xl border border-[#D4AF37]/24 bg-white/[0.06] px-4 py-3 font-tech text-sm font-bold uppercase tracking-[0.05em] text-white shadow-[0_0_34px_rgba(139,92,246,0.2),0_0_20px_rgba(212,175,55,0.09),inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl sm:text-base"
      >
        <Sparkles className="size-5 fill-[#F5D76E] text-[#F5D76E] drop-shadow-[0_0_12px_rgba(245,215,110,0.72)]" />
        PREMIUM STREETWEAR
        <span className="h-5 w-px bg-gradient-to-b from-transparent via-[#F5D76E]/65 to-transparent" />
      </motion.div>

      <motion.h1
        variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
        className="mt-7 font-display text-[clamp(2.8rem,4.6vw,5.05rem)] font-black uppercase leading-[0.96] tracking-[0.045em] text-white drop-shadow-[0_10px_32px_rgba(139,92,246,0.2)]"
      >
        <span className="block whitespace-nowrap">NOVA ERA</span>
        <span className="block whitespace-normal bg-gradient-to-b from-white via-white to-violet-200 bg-clip-text text-transparent sm:whitespace-nowrap">
          URBANOG STILA
        </span>
      </motion.h1>

      <motion.div
        variants={{ hidden: { opacity: 0, scaleX: 0.76 }, visible: { opacity: 1, scaleX: 1 } }}
        className="mt-5 flex h-px w-56 origin-left items-center bg-gradient-to-r from-[#F5D76E]/80 via-violet-300/55 to-transparent shadow-[0_0_18px_rgba(245,215,110,0.22)]"
      />

      <motion.p
        variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
        className="mt-6 max-w-[620px] text-lg leading-8 text-white/74 sm:text-[1.22rem] sm:leading-9"
      >
        Moderna odeća i aksesoari kreirani za one koji postavljaju trendove,
        ne prate ih.
      </motion.p>

      <HeroActions />
    </motion.div>
  );
}
