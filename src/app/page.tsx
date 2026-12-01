import Link from "next/link";

import { HeroSlider } from "@/components/hero-slider";
import { ServiceCard } from "@/components/service-card";
import { siteConfig } from "@/config/site";
import { services } from "@/lib/services";

export default function HomePage() {
  return (
    <>
      <HeroSlider>
        <p className="text-[11px] font-semibold uppercase tracking-[0.36em] text-gold sm:text-xs">{siteConfig.tagline}</p>
        <h1 className="font-display mt-4 max-w-3xl text-[2.75rem] font-semibold uppercase leading-[0.88] text-cream sm:text-7xl lg:text-8xl">
          MAFF
          <span className="mt-2 block text-[0.42em] font-semibold tracking-[0.22em] text-gold sm:tracking-[0.42em]">
            Agro
          </span>
        </h1>
        <p className="mt-5 max-w-md text-base leading-relaxed text-cream/90 sm:text-lg">{siteConfig.description}</p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <Link
            href="/contacto"
            className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-7 py-2.5 text-sm font-semibold text-forest shadow-sm transition hover:bg-[#b8902c]"
          >
            Contactanos
          </Link>
          <Link
            href="/servicios"
            className="text-sm font-semibold text-cream underline-offset-4 hover:underline"
          >
            Ver servicios
          </Link>
        </div>
      </HeroSlider>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Nuestras</p>
            <h2 className="font-display mt-2 text-4xl font-semibold text-forest sm:text-5xl">Áreas de trabajo</h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-ink/70">
            Insumos, grano, hacienda y energía para el establecimiento.
          </p>
        </div>
        <div className="gold-rule mt-6" />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="border-t border-forest/10 bg-white/40">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Alianzas</p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-forest sm:text-4xl">Marcas</h2>
          <p className="mt-3 max-w-xl text-base leading-relaxed text-ink/70">
            Trabajamos con las líneas que pide cada establecimiento. Semilla, sanidad, protección y nutrición, de
            acuerdo al lote y al momento del año.
          </p>
        </div>
      </section>

      <section className="bg-forest py-16 text-cream">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Contactanos</p>
          <h2 className="font-display mt-3 text-4xl font-semibold sm:text-5xl">Dejanos tu consulta</h2>
          <p className="mx-auto mt-4 max-w-xl text-cream/75">Completá el formulario y te respondemos por correo.</p>
          <Link
            href="/contacto"
            className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-8 py-2.5 text-sm font-semibold text-forest hover:bg-[#b8902c]"
          >
            Contactanos
          </Link>
        </div>
      </section>
    </>
  );
}
