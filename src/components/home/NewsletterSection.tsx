import { GlowButton } from "@/components/common/GlowButton";
import { PlaceholderVisual } from "@/components/common/PlaceholderVisual";

export function NewsletterSection() {
  return (
    <section className="relative mx-auto w-full max-w-[1760px] px-4 py-8 sm:px-6 sm:py-10 lg:px-10 xl:px-16">
      <div className="relative isolate overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-5 shadow-[0_26px_95px_rgba(0,0,0,0.42),inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-xl sm:p-6 lg:p-7">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_14%_50%,rgba(139,92,246,0.34),transparent_24%),radial-gradient(circle_at_84%_52%,rgba(212,175,55,0.11),transparent_26%),linear-gradient(115deg,rgba(255,255,255,0.05),transparent_46%)]" />
        <div className="relative grid gap-6 lg:grid-cols-[0.82fr_1.6fr_1.15fr] lg:items-center">
          <PlaceholderVisual
            label="drop alert"
            type="newsletter"
            imageSrc="/images/exclusive-deals.avif"
            className="min-h-56 rounded-xl lg:min-h-48"
          />

          <div>
            <p className="font-tech text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#F5D76E]/85">
              BUDI UVEK KORAK ISPRED
            </p>
            <h2 className="mt-3 font-display text-3xl font-black uppercase leading-tight tracking-[0.02em] text-white sm:text-4xl">
              EXCLUSIVE DROPS & DEALS
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-6 text-[#C8C8D6]/86 sm:text-base">
              Prijavi se na naš newsletter i prvi saznaj za nove kolekcije,
              ekskluzivne dropove i posebne ponude.
            </p>
          </div>

          <div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <label className="min-w-0 flex-1">
                <span className="sr-only">E-mail adresa</span>
                <input
                  type="email"
                  placeholder="Unesi svoju e-mail adresu"
                  className="h-14 w-full rounded-xl border border-white/10 bg-black/35 px-4 text-sm text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] outline-none transition placeholder:text-white/38 focus:border-violet-300/55 focus:bg-white/[0.05]"
                />
              </label>
              <GlowButton variant="filled" className="h-14 shrink-0">
                Prijavi me
              </GlowButton>
            </div>
            <p className="mt-3 text-xs text-[#A8A8B8]">
              Bez spama. Obaveštavamo samo važno.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
