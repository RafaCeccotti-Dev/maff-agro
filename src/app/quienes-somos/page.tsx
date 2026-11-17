import type { Metadata } from "next";
import Image from "next/image";

import { QuoteButton } from "@/components/quote-button";

export const metadata: Metadata = { title: "Quiénes somos" };

export default function QuienesSomosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">MAFF Agro</p>
      <h1 className="font-display mt-2 text-4xl font-semibold text-forest sm:text-5xl">Quiénes somos</h1>
      <div className="mt-10 grid items-start gap-10 md:grid-cols-2">
        <div className="relative min-h-[280px] overflow-hidden rounded-3xl sm:min-h-[400px]">
          <Image
            src="/about.jpg"
            alt="Hacienda en el campo"
            fill
            quality={90}
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="space-y-4 text-base leading-relaxed text-ink/80">
          <p>
            Somos una empresa agropecuaria. Trabajamos junto al productor con insumos veterinarios, semillas,
            agroquímicos, comercialización de granos, ganadería y energías renovables.
          </p>
          <p>Cada establecimiento es distinto. Hablamos el trabajo y armamos la propuesta.</p>
          <QuoteButton />
        </div>
      </div>
    </div>
  );
}
