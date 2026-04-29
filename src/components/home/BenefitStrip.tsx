import { CreditCard, RotateCcw, ShieldCheck, Truck } from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    title: "Sigurna kupovina",
    subtitle: "SSL enkripcija",
  },
  {
    icon: Truck,
    title: "Brza dostava",
    subtitle: "1-2 radna dana",
  },
  {
    icon: RotateCcw,
    title: "Lako vraćanje",
    subtitle: "30 dana za povrat",
  },
  {
    icon: CreditCard,
    title: "Sigurna plaćanja",
    subtitle: "Kartice & keš pri dostavi",
  },
];

export function BenefitStrip() {
  return (
    <section className="mx-auto w-full max-w-[1760px] px-4 pb-8 sm:px-6 lg:px-10 xl:px-16">
      <div className="grid overflow-hidden rounded-b-2xl border border-white/10 bg-[#020204]/92 shadow-[0_22px_80px_rgba(0,0,0,0.42)] sm:grid-cols-2 lg:grid-cols-4">
        {benefits.map((benefit) => {
          const Icon = benefit.icon;

          return (
            <div
              key={benefit.title}
              className="flex items-center gap-4 border-b border-white/10 px-5 py-5 last:border-b-0 sm:[&:nth-child(n+3)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
            >
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/8 text-[#F5D76E] shadow-[0_0_20px_rgba(212,175,55,0.12)]">
                <Icon className="size-5" />
              </div>
              <div>
                <h3 className="font-tech text-sm font-bold uppercase tracking-[0.09em] text-white">
                  {benefit.title}
                </h3>
                <p className="mt-1 text-sm text-[#A8A8B8]">{benefit.subtitle}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
