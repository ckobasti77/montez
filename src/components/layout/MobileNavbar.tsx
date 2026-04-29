"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { navItems } from "@/data/navItems";
import { useState } from "react";

type MobileNavbarProps = {
  className?: string;
};

export function MobileNavbar({ className }: MobileNavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <button
        type="button"
        aria-label="Otvori meni"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="flex size-11 items-center justify-center rounded-2xl border border-[#D4AF37]/20 bg-white/[0.06] text-white shadow-[0_0_16px_rgba(212,175,55,0.08)] transition hover:border-[#F5D76E]/50 hover:bg-white/[0.1] hover:text-[#F5D76E]"
      >
        <Menu className="size-5" />
      </button>

      <div
        className={`fixed inset-0 z-[80] bg-black/65 backdrop-blur-sm transition-opacity duration-300 ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
      />

      <aside
        className={`fixed right-3 top-3 z-[90] flex h-[calc(100dvh-1.5rem)] w-[min(380px,calc(100vw-1.5rem))] flex-col rounded-3xl border border-[#D4AF37]/18 bg-[#0a0a12]/95 p-5 text-white shadow-[0_0_80px_rgba(139,92,246,0.22),0_0_28px_rgba(212,175,55,0.1)] backdrop-blur-2xl transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-[110%]"
        }`}
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between gap-4">
          <Link
            href="/"
            className="relative h-14 w-32"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/logo/montez-logo.png"
              alt="Monte Z"
              fill
              sizes="128px"
              className="object-contain object-left"
            />
          </Link>
          <button
            type="button"
            aria-label="Zatvori meni"
            onClick={() => setOpen(false)}
            className="flex size-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.06] transition hover:border-[#D4AF37]/45 hover:bg-white/[0.1] hover:text-[#F5D76E]"
          >
            <X className="size-5" />
          </button>
        </div>

        <label className="mt-7 flex h-[52px] items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 text-white/70 transition focus-within:border-[#D4AF37]/45">
          <Search className="size-5 text-[#F5D76E]/60" />
          <input
            type="search"
            placeholder="Pretraži proizvode..."
            className="h-full min-w-0 flex-1 bg-transparent font-tech text-base font-medium text-white outline-none placeholder:text-white/45"
          />
        </label>

        <nav className="mt-7 flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`rounded-2xl px-4 py-3 font-tech text-lg font-semibold uppercase tracking-[0.03em] transition ${
                item.active
                  ? "bg-white/[0.08] text-white shadow-[inset_3px_0_0_#D4AF37,0_0_18px_rgba(212,175,55,0.08)]"
                  : "text-white/68 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto grid grid-cols-3 gap-3 pt-8">
          {[
            { label: "Profil", icon: User },
            { label: "Omiljeno", icon: Heart },
            { label: "Korpa", icon: ShoppingBag },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <button
                key={item.label}
                type="button"
                className="relative flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/[0.05] px-3 py-4 font-tech text-sm font-semibold text-white/70 transition hover:border-[#D4AF37]/40 hover:text-white"
              >
                <Icon className="size-5 text-white" />
                {item.label}
                {item.label === "Korpa" ? (
                  <span className="absolute right-4 top-3 flex size-4 items-center justify-center rounded-full bg-[#D4AF37] text-[10px] text-black shadow-[0_0_12px_rgba(212,175,55,0.42)]">
                    2
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </aside>
    </div>
  );
}
