import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductCard } from "@/components/home/ProductCard";
import { bestsellerProducts } from "@/data/products";

const tabs = ["Bestselleri", "Novo", "Streetwear", "Aksesoari"];

export function BestsellersSection() {
  return (
    <section id="bestsellers" className="relative mx-auto w-full max-w-[1760px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-16">
      <SectionHeader
        title="BESTSELLERI"
        subtitle="Najtraženiji komadi. Provereno. Stil koji ne izlazi iz mode."
        action={
          <div className="flex w-full overflow-hidden rounded-xl border border-white/10 bg-black/35 shadow-[0_0_28px_rgba(212,175,55,0.08)] sm:w-auto">
            {tabs.map((tab, index) => {
              const active = index === 0;

              return (
                <button
                  key={tab}
                  type="button"
                  className={`min-h-11 flex-1 border-r border-white/10 px-4 font-tech text-[0.66rem] font-bold uppercase tracking-[0.09em] transition last:border-r-0 sm:min-w-32 sm:flex-none ${
                    active
                      ? "border-[#D4AF37]/65 bg-[#D4AF37]/8 text-white shadow-[inset_0_0_24px_rgba(212,175,55,0.12),0_0_22px_rgba(212,175,55,0.12)]"
                      : "text-white/68 hover:bg-white/[0.05] hover:text-white"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6 xl:gap-5">
        {bestsellerProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
