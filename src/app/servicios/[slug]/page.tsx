import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { QuoteButton } from "@/components/quote-button";
import { getService, services } from "@/lib/services";

type ServicePageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: ServicePageProps): Metadata {
  const service = getService(params.slug);
  return { title: service?.title ?? "Servicio" };
}

export default function ServicePage({ params }: ServicePageProps) {
  const service = getService(params.slug);
  if (!service) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <Link href="/servicios" className="text-sm font-medium text-leaf hover:text-forest">
        ← Todos los servicios
      </Link>
      <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center">
        <Image
          src={service.icon}
          alt=""
          width={160}
          height={160}
          unoptimized
          className="h-28 w-28 object-contain sm:h-32 sm:w-32"
        />
        <div>
          <h1 className="font-display text-4xl font-semibold text-forest">{service.title}</h1>
          <p className="mt-2 max-w-2xl text-ink/80">{service.intro}</p>
        </div>
      </div>

      <div className="mt-10 space-y-5">
        {service.items.map((item) => (
          <article key={item.title} className="rounded-2xl border border-forest/10 bg-white/70 p-6">
            <h2 className="font-display text-2xl font-semibold text-forest">{item.title}</h2>
            <p className="mt-2 text-ink/75">{item.text}</p>
            <div className="mt-4">
              <QuoteButton service={service.title} item={item.title} />
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
