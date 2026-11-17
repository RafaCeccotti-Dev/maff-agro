import type { Metadata } from "next";

import { ServiceCard } from "@/components/service-card";
import { services } from "@/lib/services";

export const metadata: Metadata = { title: "Servicios" };

export default function ServiciosPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <h1 className="font-display text-4xl font-semibold text-forest sm:text-5xl">Servicios</h1>
      <p className="mt-3 max-w-2xl text-ink/75">Seis rubros. Entrá a cada uno para ver qué hacemos.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.slug} service={service} />
        ))}
      </div>
    </div>
  );
}
