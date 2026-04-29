import { RefreshCcw, ShieldCheck, Truck } from "lucide-react";

const trustBadges = [
  {
    title: "Premium kvalitet",
    text: "Pažljivo birani materijali",
    icon: ShieldCheck,
  },
  {
    title: "Brza dostava",
    text: "1-2 radna dana",
    icon: Truck,
  },
  {
    title: "Lako vraćanje",
    text: "30 dana za povrat",
    icon: RefreshCcw,
  },
];

export function TrustBadges() {
  return (
    <div className="mt-9 grid gap-3 sm:grid-cols-3 lg:max-w-[640px]">
      {trustBadges.map((badge) => {
        const Icon = badge.icon;
        const isPremium = badge.title === "Premium kvalitet";

        return (
          <div
            key={badge.title}
            className={`group flex min-h-[78px] items-center gap-3 rounded-2xl border bg-black/30 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_0_30px_rgba(0,0,0,0.25)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/[0.06] ${
              isPremium
                ? "border-[#D4AF37]/24 hover:border-[#F5D76E]/48 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_0_28px_rgba(212,175,55,0.14)]"
                : "border-white/10 hover:border-violet-400/45"
            }`}
          >
            <span
              className={`flex size-9 shrink-0 items-center justify-center rounded-xl transition group-hover:drop-shadow-[0_0_16px_rgba(139,92,246,0.9)] ${
                isPremium
                  ? "text-[#F5D76E] drop-shadow-[0_0_12px_rgba(245,215,110,0.36)] group-hover:text-[#F5D76E]"
                  : "text-violet-400 group-hover:text-violet-200"
              }`}
            >
              <Icon className="size-7" strokeWidth={1.85} />
            </span>
            <span className="min-w-0">
              <span className="block whitespace-nowrap font-tech text-[13px] font-bold uppercase leading-none tracking-[0.03em] text-white">
                {badge.title}
              </span>
              <span className="mt-1.5 block text-xs leading-snug text-white/66">
                {badge.text}
              </span>
            </span>
          </div>
        );
      })}
    </div>
  );
}
