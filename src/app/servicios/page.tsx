import type { Metadata } from "next";

import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Servicios" };

export default function ServiciosPage() {
  return (
    <>
      <div className="bg-forest py-14 text-cream sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-gold">Áreas de trabajo</p>
          <h1 className="font-display mt-2 text-5xl font-semibold sm:text-6xl">Servicios</h1>
          <p className="mt-3 max-w-xl text-cream/75">
            Insumos, grano, hacienda y energía. Entrá a cada línea y pedí cotización.
          </p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        <div className="grid gap-3 sm:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      </div>
    </>
  );
}
