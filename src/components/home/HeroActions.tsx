"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0 },
};

export function HeroActions() {
  return (
    <motion.div
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.08 } },
      }}
      className="mt-8 flex flex-col gap-3 sm:flex-row sm:gap-5"
    >
      <motion.div variants={item}>
        <Link
          href="#kolekcija"
          className="group flex h-16 w-full items-center justify-center gap-4 rounded-2xl border border-[#D4AF37]/34 bg-gradient-to-r from-violet-500 via-violet-500 to-blue-600 px-8 font-tech text-base font-bold uppercase tracking-[0.04em] text-white shadow-[0_0_45px_rgba(139,92,246,0.5),0_0_22px_rgba(212,175,55,0.14),inset_0_1px_0_rgba(255,255,255,0.18)] transition hover:translate-y-[-2px] hover:border-[#F5D76E]/62 hover:shadow-[0_0_65px_rgba(59,130,246,0.48),0_0_28px_rgba(245,215,110,0.22)] sm:w-[250px]"
        >
          Kupi odmah
          <ArrowRight className="size-5 text-[#F5D76E] drop-shadow-[0_0_10px_rgba(245,215,110,0.55)] transition group-hover:translate-x-1" />
        </Link>
      </motion.div>

      <motion.div variants={item}>
        <Link
          href="#kolekcija"
          className="group flex h-16 w-full items-center justify-center gap-4 rounded-2xl border border-white/22 bg-black/20 px-8 font-tech text-base font-bold uppercase tracking-[0.04em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] backdrop-blur-xl transition hover:translate-y-[-2px] hover:border-[#D4AF37]/55 hover:bg-white/[0.06] hover:shadow-[0_0_24px_rgba(212,175,55,0.16),inset_0_1px_0_rgba(255,255,255,0.1)] sm:w-[260px]"
        >
          Pogledaj kolekciju
          <ArrowUpRight className="size-4 text-[#F5D76E]/85 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F5D76E]" />
        </Link>
      </motion.div>
    </motion.div>
  );
}
