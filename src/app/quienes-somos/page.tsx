import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Quiénes somos" };

export default function QuienesSomosPage() {
  return (
    <>
      <div className="bg-forest py-14 text-cream sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">MAFF Agro</p>
          <h1 className="font-display mt-2 text-5xl font-semibold sm:text-6xl">Quiénes somos</h1>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="relative min-h-[280px] overflow-hidden sm:min-h-[480px]">
            <Image
              src="/about.jpg"
              alt="Hacienda en el campo"
              fill
              quality={100}
              unoptimized
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div>
            <div className="gold-rule mb-6" />
            <p className="text-lg leading-relaxed text-ink/85">
              Somos una empresa agropecuaria de {siteConfig.locationLabel}. Trabajamos junto al productor: insumos
              veterinarios, semillas, agroquímicos, comercialización de granos, ganadería y energías renovables.
            </p>
            <p className="mt-4 leading-relaxed text-ink/70">
              No hay un paquete único. Vemos el establecimiento, hablamos el planteo y armamos la propuesta — en el lote,
              en el corral o en el silo.
            </p>
            <div className="mt-8">
              <Link
                href="/contacto"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-7 py-2.5 text-sm font-semibold text-forest shadow-sm transition hover:bg-[#b8902c]"
              >
                Contactanos
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
