import { Heart, ShoppingBag } from "lucide-react";
import { PlaceholderVisual } from "@/components/common/PlaceholderVisual";
import type { Product } from "@/data/products";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.09),rgba(255,255,255,0.026)_42%,rgba(109,40,217,0.08))] p-2.5 shadow-[0_24px_80px_rgba(0,0,0,0.34),inset_0_1px_0_rgba(255,255,255,0.09),inset_0_-1px_0_rgba(255,255,255,0.035)] backdrop-blur-2xl transition duration-300 hover:-translate-y-1 hover:border-violet-300/45 hover:bg-white/[0.055] hover:shadow-[0_28px_95px_rgba(0,0,0,0.42),0_0_34px_rgba(139,92,246,0.22),0_0_20px_rgba(212,175,55,0.08)]">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_34%_12%,rgba(168,85,247,0.22),transparent_34%),radial-gradient(circle_at_80%_18%,rgba(245,215,110,0.08),transparent_28%),radial-gradient(circle_at_50%_72%,rgba(59,130,246,0.14),transparent_38%)]" />
      <div className="product-card-particles pointer-events-none absolute inset-0 rounded-2xl opacity-65" />
      <div className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-[linear-gradient(140deg,rgba(212,175,55,0.16),transparent_22%,rgba(139,92,246,0.16)_68%,transparent)] opacity-0 transition duration-300 group-hover:opacity-100" />
      <div className="relative -mx-2.5 -mt-2.5">
        <span className="absolute left-3 top-3 z-10 rounded-md border border-violet-200/20 bg-violet-500/40 px-2 py-1 font-tech text-[0.55rem] font-bold uppercase tracking-[0.1em] text-violet-50 shadow-[0_0_18px_rgba(139,92,246,0.42)]">
          {product.badge}
        </span>
        <button
          type="button"
          aria-label={`Sačuvaj ${product.name}`}
          className="absolute right-3 top-3 z-10 flex size-8 items-center justify-center rounded-full border border-[#D4AF37]/35 bg-black/40 text-[#F5D76E] shadow-[0_0_16px_rgba(212,175,55,0.12)] backdrop-blur-md transition hover:border-[#F5D76E]/75 hover:bg-[#D4AF37]/10"
        >
          <Heart className="size-4" />
        </button>

        <PlaceholderVisual
          label={product.type}
          type={product.type}
          imageSrc={product.imageSrc}
          variant="product"
          className="aspect-[4/5] min-h-44 rounded-b-none rounded-t-2xl sm:min-h-52 xl:min-h-48 2xl:min-h-60"
        />
      </div>

      <div className="relative px-1.5 pb-1.5 pt-3">
        <p className="font-tech text-[0.62rem] font-bold uppercase tracking-[0.16em] text-white/55">
          {product.brand}
        </p>
        <h3 className="mt-1 min-h-10 text-sm font-semibold leading-5 text-[#F7F7FF] sm:text-[0.95rem]">
          {product.name}
        </h3>
        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="font-tech text-base font-bold text-white sm:text-lg">
            {product.price}
          </p>
          <button
            type="button"
            aria-label={`Dodaj ${product.name} u korpu`}
            className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-violet-300/25 bg-violet-600 text-white shadow-[0_0_22px_rgba(139,92,246,0.35)] transition hover:border-[#F5D76E]/55 hover:bg-violet-500 hover:shadow-[0_0_26px_rgba(139,92,246,0.55),0_0_14px_rgba(212,175,55,0.22)]"
          >
            <ShoppingBag className="size-4" />
          </button>
        </div>
      </div>
    </article>
  );
}
