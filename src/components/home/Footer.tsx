import Image from "next/image";
import {
  Camera,
  MessageCircle,
  Music2,
  Play,
  type LucideIcon,
} from "lucide-react";
import { footerLinkGroups, socialLinks } from "@/data/footerLinks";

const socialIcons: Record<string, LucideIcon> = {
  Instagram: Camera,
  TikTok: Music2,
  YouTube: Play,
  Facebook: MessageCircle,
};

export function Footer() {
  return (
    <footer className="relative mx-auto w-full max-w-[1760px] px-4 pt-8 sm:px-6 sm:pt-10 lg:px-10 xl:px-16">
      <div className="relative overflow-hidden rounded-t-2xl border border-b-0 border-white/10 bg-[#050509]/86 p-6 shadow-[0_-18px_90px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-8 lg:p-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(139,92,246,0.14),transparent_30%),radial-gradient(circle_at_86%_20%,rgba(212,175,55,0.08),transparent_28%)]" />
        <div className="relative grid gap-9 lg:grid-cols-[1.35fr_2.65fr_0.7fr]">
          <div>
            <div className="relative h-16 w-48">
              <Image
                src="/logo/montez-logo.png"
                alt="Montez"
                fill
                sizes="192px"
                className="object-contain object-left"
              />
            </div>
            <p className="mt-5 max-w-sm text-sm leading-6 text-[#A8A8B8]">
              Premium streetwear za one koji žive autentično. Kvalitet. Stil.
              Stav.
            </p>
            <p className="mt-8 text-xs text-[#F5D76E]/80">
              © 2026 Montez. Sva prava zadržana.
            </p>
          </div>

          <div className="grid gap-7 sm:grid-cols-3">
            {footerLinkGroups.map((group) => (
              <div key={group.title}>
                <h3 className="font-tech text-sm font-bold uppercase tracking-[0.12em] text-[#F5D76E]/90">
                  {group.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#featured-products"
                        className="text-sm text-[#A8A8B8] transition hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div>
            <h3 className="font-tech text-sm font-bold uppercase tracking-[0.12em] text-[#F5D76E]/90">
              PRATI NAS
            </h3>
            <ul className="mt-4 space-y-3">
              {socialLinks.map((link) => {
                const Icon = socialIcons[link];

                return (
                  <li key={link}>
                    <a
                      href="#featured-products"
                      className="group inline-flex items-center gap-3 text-sm text-[#A8A8B8] transition hover:text-white"
                    >
                      <Icon className="size-4 text-[#F5D76E]/82 transition group-hover:text-violet-200" />
                      {link}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
