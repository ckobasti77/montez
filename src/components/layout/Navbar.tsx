"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Search, ShoppingBag, User } from "lucide-react";
import { motion } from "motion/react";
import { MobileNavbar } from "@/components/layout/MobileNavbar";
import { navItems } from "@/data/navItems";

const iconButtonClass =
  "relative flex size-11 items-center justify-center rounded-2xl text-white transition hover:bg-white/[0.08] hover:text-[#F5D76E] hover:drop-shadow-[0_0_16px_rgba(245,215,110,0.32)]";

export function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-50 px-3 sm:top-6 sm:px-6"
    >
      <div className="mx-auto flex h-[72px] max-w-[1660px] items-center gap-4 rounded-[1.35rem] border border-white/12 bg-[#080912]/78 px-4 shadow-[0_18px_90px_rgba(0,0,0,0.56),0_0_76px_rgba(139,92,246,0.13),0_0_28px_rgba(212,175,55,0.06),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-2xl lg:h-[94px] lg:gap-6 lg:px-8 xl:gap-7">
        <Link
          href="/"
          aria-label="Monte Z početna"
          className="relative h-[52px] w-32 shrink-0 sm:w-40 lg:h-[60px] lg:w-40 xl:w-48 2xl:w-[288px]"
        >
          <Image
            src="/logo/montez-logo.png"
            alt="Monte Z"
            fill
            priority
            sizes="(min-width: 1280px) 176px, (min-width: 1024px) 160px, 160px"
            className="object-contain object-left"
          />
        </Link>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-8 2xl:gap-10">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`group relative whitespace-nowrap py-2 font-tech text-[15px] font-bold uppercase tracking-[0.03em] text-white transition ${
                item.active ? "text-white" : "text-white/72 hover:text-white"
              }`}
            >
              {item.label}
              <span
                className={`absolute inset-x-0 -bottom-3 h-0.5 rounded-full bg-gradient-to-r from-violet-500 via-[#F5D76E] to-blue-500 shadow-[0_0_14px_rgba(139,92,246,0.78),0_0_10px_rgba(245,215,110,0.22)] transition ${
                  item.active
                    ? "opacity-100"
                    : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-100"
                }`}
              />
            </Link>
          ))}
        </nav>

        <label className="ml-auto hidden h-14 w-[250px] items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.06] px-5 text-white/70 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_0_26px_rgba(59,130,246,0.05)] transition focus-within:border-[#D4AF37]/42 focus-within:bg-white/[0.08] min-[1360px]:flex xl:w-[285px]">
          <input
            type="search"
            placeholder="Pretraži proizvode..."
            className="h-full min-w-0 flex-1 bg-transparent font-tech text-[15px] font-medium text-white outline-none placeholder:text-white/50"
          />
          <Search className="size-5 shrink-0 text-white/80" />
        </label>

        <div className="hidden items-center gap-2 lg:flex">
          <button type="button" aria-label="Profil" className={iconButtonClass}>
            <User className="size-6" />
          </button>
          <button
            type="button"
            aria-label="Omiljeni proizvodi"
            className={iconButtonClass}
          >
            <Heart className="size-6" />
          </button>
          <button type="button" aria-label="Korpa" className={iconButtonClass}>
            <ShoppingBag className="size-6" />
            <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full border border-[#F5D76E]/45 bg-gradient-to-br from-violet-500 to-[#D4AF37] text-[11px] font-bold leading-none text-white shadow-[0_0_18px_rgba(139,92,246,0.7),0_0_10px_rgba(212,175,55,0.28)]">
              2
            </span>
          </button>
        </div>

        <MobileNavbar className="ml-auto lg:hidden" />
      </div>
    </motion.header>
  );
}
