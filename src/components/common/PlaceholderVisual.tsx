import Image from "next/image";
import { Mail, Sparkles } from "lucide-react";
import type { ProductType } from "@/data/products";

export type PlaceholderType = ProductType | "banner" | "fabric" | "newsletter";

type PlaceholderVisualProps = {
  label: string;
  type: PlaceholderType;
  className?: string;
  imageSrc?: string;
  variant?: "default" | "product";
};

const typeCopy: Record<PlaceholderType, string> = {
  hoodie: "Hoodie silhouette",
  "t-shirt": "Urban tee",
  tracksuit: "Tracksuit set",
  perfume: "Noir bottle",
  watch: "Black edition",
  bag: "Crossbody bag",
  pants: "Cargo detail",
  banner: "Campaign visual",
  fabric: "Material detail",
  newsletter: "Exclusive drops",
};

const typeShape: Record<PlaceholderType, string> = {
  hoodie: "rounded-t-[46%] rounded-b-2xl",
  "t-shirt": "rounded-t-3xl rounded-b-lg",
  tracksuit: "rounded-[2rem]",
  perfume: "rounded-t-xl rounded-b-3xl",
  watch: "rounded-full",
  bag: "rounded-2xl",
  pants: "rounded-xl",
  banner: "rounded-[2rem]",
  fabric: "rounded-[2rem]",
  newsletter: "rounded-3xl",
};

const productImageScale: Partial<Record<PlaceholderType, string>> = {
  hoodie: "scale-[1.02]",
  "t-shirt": "scale-[1.08]",
  tracksuit: "scale-[0.92]",
  perfume: "scale-[1.05]",
  watch: "scale-[1.07]",
  bag: "scale-[1.04]",
  pants: "scale-[0.92]",
};

export function PlaceholderVisual({
  label,
  type,
  className = "",
  imageSrc,
  variant = "default",
}: PlaceholderVisualProps) {
  const isNewsletter = type === "newsletter";
  const isProduct = variant === "product";

  return (
    <div
      className={`relative isolate overflow-hidden ${
        isProduct
          ? "bg-transparent"
          : "rounded-2xl border border-white/10 bg-[#050509] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
      } ${className}`}
      aria-label={`${label} placeholder`}
    >
      <div
        className={`absolute ${
          isProduct
            ? "inset-[-18%] bg-[radial-gradient(ellipse_at_50%_30%,rgba(168,85,247,0.38),transparent_42%),radial-gradient(circle_at_76%_66%,rgba(59,130,246,0.18),transparent_32%),linear-gradient(145deg,rgba(255,255,255,0.07),transparent_48%,rgba(2,2,4,0.18))] opacity-85 [mask-image:radial-gradient(ellipse_at_center,black_18%,black_48%,transparent_76%)]"
            : "inset-0 bg-[radial-gradient(circle_at_50%_22%,rgba(168,85,247,0.32),transparent_34%),radial-gradient(circle_at_78%_72%,rgba(59,130,246,0.16),transparent_30%),linear-gradient(145deg,rgba(255,255,255,0.08),rgba(255,255,255,0.015)_34%,rgba(2,2,4,0.94))]"
        }`}
      />
      <div className="absolute -left-10 top-8 h-24 w-40 rotate-[-22deg] rounded-full bg-violet-500/16 blur-2xl" />
      <div className="absolute right-4 top-5 h-24 w-px rotate-45 bg-gradient-to-b from-transparent via-[#F5D76E]/70 to-transparent opacity-55" />
      <div className="absolute bottom-5 left-6 h-px w-28 bg-gradient-to-r from-[#D4AF37]/70 via-violet-400/50 to-transparent opacity-65" />
      <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.08)_44%,transparent_54%)] opacity-30" />

      <div className="absolute left-[13%] top-[18%] size-2 rounded-full bg-[#F5D76E] shadow-[0_0_16px_rgba(245,215,110,0.7)]" />
      <div className="absolute right-[22%] top-[30%] size-1.5 rounded-full bg-violet-300 shadow-[0_0_16px_rgba(168,85,247,0.8)]" />
      <div className="absolute bottom-[26%] right-[13%] size-1 rounded-full bg-blue-300/80 shadow-[0_0_16px_rgba(59,130,246,0.7)]" />

      <div
        className={`relative flex h-full min-h-[170px] items-center justify-center ${
          isProduct ? "p-0" : "p-5"
        }`}
      >
        {imageSrc ? (
          <div
            className={`relative h-full min-h-36 w-full overflow-hidden rounded-xl drop-shadow-[0_0_34px_rgba(139,92,246,0.36)] ${
              isProduct ? "max-w-64" : ""
            } ${
              productImageScale[type] ?? ""
            }`}
          >
            <Image
              src={imageSrc}
              alt={`${label} product visual`}
              fill
              sizes={
                isProduct
                  ? "(max-width: 640px) 42vw, (max-width: 1024px) 26vw, 16vw"
                  : "(max-width: 1024px) 92vw, 26vw"
              }
              className={`object-center ${
                isProduct ? "object-contain" : "object-cover"
              }`}
            />
            {!isProduct ? (
              <div className="absolute inset-0 bg-gradient-to-t from-[#050509]/76 via-[#050509]/10 to-transparent" />
            ) : null}
          </div>
        ) : isNewsletter ? (
          <div className="relative flex size-24 items-center justify-center rounded-[2rem] border border-violet-300/30 bg-violet-500/12 shadow-[0_0_40px_rgba(139,92,246,0.42),inset_0_1px_0_rgba(255,255,255,0.12)] sm:size-32">
            <Mail className="size-12 text-violet-100 drop-shadow-[0_0_18px_rgba(168,85,247,0.8)] sm:size-16" />
            <span className="absolute -right-2 -top-2 size-5 rounded-full border border-[#F5D76E]/70 bg-[#D4AF37]/25 shadow-[0_0_18px_rgba(212,175,55,0.5)]" />
          </div>
        ) : (
          <div
            className={`relative flex h-[62%] min-h-24 w-[54%] max-w-56 items-center justify-center bg-[linear-gradient(145deg,rgba(10,10,16,0.74),rgba(80,31,150,0.28),rgba(6,6,12,0.62))] shadow-[0_0_46px_rgba(139,92,246,0.35)] ${typeShape[type]}`}
          >
            <Sparkles className="size-9 text-violet-100/85 drop-shadow-[0_0_18px_rgba(168,85,247,0.8)]" />
          </div>
        )}
      </div>

      {!isProduct ? (
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3">
          <div>
            <p className="font-tech text-[0.6rem] font-bold uppercase tracking-[0.18em] text-[#F5D76E]/80">
              {label}
            </p>
            <p className="mt-1 text-[0.66rem] uppercase tracking-[0.12em] text-white/45">
              {typeCopy[type]}
            </p>
          </div>
          <span className="h-8 w-8 rounded-full border border-white/10 bg-white/[0.04]" />
        </div>
      ) : null}
    </div>
  );
}
