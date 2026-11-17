import Image from "next/image";
import Link from "next/link";

import { HeroSlider } from "@/components/hero-slider";
import { QuoteButton } from "@/components/quote-button";
import { ServiceCard } from "@/components/service-card";
import { siteConfig } from "@/config/site";
import { services } from "@/lib/services";

export default function HomePage() {
  return (
    <>
      <HeroSlider>
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold sm:text-sm">{siteConfig.tagline}</p>
        <h1 className="font-display mt-3 max-w-3xl text-5xl font-semibold uppercase leading-[0.92] text-cream drop-shadow-sm sm:text-7xl">
          {siteConfig.name}
        </h1>
        <p className="mt-4 max-w-lg text-base font-medium leading-relaxed text-cream drop-shadow sm:text-lg">
          {siteConfig.description}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <QuoteButton>Pedí cotización</QuoteButton>
          <Link href="/servicios" className="text-sm font-semibold text-cream underline-offset-4 hover:underline">
            Ver servicios
          </Link>
        </div>
      </HeroSlider>

      <section className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="font-display text-3xl font-semibold text-forest sm:text-4xl">Nuestros servicios</h2>
        <p className="mt-2 max-w-2xl text-ink/75">Seis líneas de trabajo para el establecimiento.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </section>

      <section className="bg-white/60">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
          <div className="relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[380px]">
            <Image
              src="/about.jpg"
              alt="Campo y hacienda"
              fill
              quality={90}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold text-forest sm:text-4xl">Quiénes somos</h2>
            <p className="mt-4 leading-relaxed text-ink/80">
              MAFF Agro acompaña al productor en insumos veterinarios, semillas, agroquímicos, granos, hacienda y
              energía solar.
            </p>
            <Link
              href="/quienes-somos"
              className="mt-6 inline-block text-sm font-semibold text-forest underline-offset-4 hover:underline"
            >
              Conocenos
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-forest py-16 text-center text-cream">
        <h2 className="font-display text-3xl font-semibold sm:text-4xl">Escribinos y vemos el trabajo</h2>
        <p className="mx-auto mt-3 max-w-xl text-cream/80">WhatsApp para lo inmediato. El formulario si preferís dejar la consulta por escrito.</p>
        <div className="mt-8">
          <QuoteButton className="bg-gold text-forest hover:bg-[#b8902c]">Pedí cotización</QuoteButton>
        </div>
      </section>
    </>
  );
}
