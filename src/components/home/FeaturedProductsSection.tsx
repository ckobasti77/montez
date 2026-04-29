import { GlowButton } from "@/components/common/GlowButton";
import { SectionHeader } from "@/components/common/SectionHeader";
import { ProductCard } from "@/components/home/ProductCard";
import { featuredProducts } from "@/data/products";

export function FeaturedProductsSection() {
  return (
    <section id="featured-products" className="relative mx-auto w-full max-w-[1760px] px-4 pt-10 sm:px-6 sm:pt-14 lg:px-10 xl:px-16">
      <SectionHeader
        title={"IZDVOJENI\nPROIZVODI"}
        subtitle="Pažljivo odabrani komadi koji definišu vaš stil."
        action={
          <GlowButton href="#bestsellers" compact>
            Pogledaj sve proizvode
          </GlowButton>
        }
      />
      <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-6 xl:gap-5">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
