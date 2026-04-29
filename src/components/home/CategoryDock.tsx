import Link from "next/link";
import Image from "next/image";
import { categories } from "@/data/categories";

export function CategoryDock() {
  return (
    <section id="kolekcija" aria-label="Kategorije" className="min-w-0 lg:mt-4">
      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-7 lg:overflow-visible lg:pb-0">
        {categories.map((category) => (
          <Link
            key={category.label}
            href={category.href}
            className="group relative isolate flex min-h-[118px] min-w-[92px] flex-col items-center justify-center gap-4 overflow-hidden rounded-2xl border border-white/12 bg-[linear-gradient(145deg,rgba(255,255,255,0.075),rgba(255,255,255,0.025))] px-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_18px_55px_rgba(0,0,0,0.3)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/42 hover:bg-white/[0.075] hover:shadow-[0_0_30px_rgba(139,92,246,0.24),0_0_18px_rgba(212,175,55,0.1)] lg:min-w-0"
          >
            <span className="pointer-events-none absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-[#F5D76E]/50 to-transparent opacity-45 transition duration-300 group-hover:opacity-100" />
            <span className="pointer-events-none absolute bottom-3 right-3 size-1.5 rounded-full bg-[#F5D76E]/60 opacity-55 shadow-[0_0_12px_rgba(245,215,110,0.45)] transition duration-300 group-hover:opacity-100" />
            <span className="relative flex size-12 items-center justify-center rounded-2xl text-violet-400 transition duration-300 group-hover:text-[#F5D76E] group-hover:drop-shadow-[0_0_14px_rgba(245,215,110,0.42)]">
              <Image
                src={category.imageSrc}
                alt={category.imageAlt ?? `${category.label} ikonica`}
                fill
                sizes="48px"
                className="object-contain p-1.5 opacity-90 drop-shadow-[0_0_14px_rgba(139,92,246,0.38)] transition duration-300 group-hover:scale-105 group-hover:opacity-100"
              />
            </span>
            <span className="font-tech text-[13px] font-bold uppercase tracking-[0.03em] text-white/88">
              {category.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
