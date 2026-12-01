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
    <>
      <div className="relative min-h-[42vh] overflow-hidden">
        <Image
          src={service.photo}
          alt=""
          fill
          priority
          quality={100}
          unoptimized
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-forest/90 via-forest/55 to-forest/20" />
        <div className="relative mx-auto flex min-h-[42vh] max-w-6xl flex-col justify-end px-4 pb-10 pt-16 sm:px-6">
          <Link href="/servicios" className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
            ← Todas las líneas
          </Link>
          <p className="mt-4 font-display text-xl tracking-[0.2em] text-gold">{service.n}</p>
          <h1 className="font-display mt-1 text-4xl font-semibold text-cream sm:text-6xl">{service.title}</h1>
          <p className="mt-3 max-w-2xl text-cream/85">{service.intro}</p>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
        <div className="divide-y divide-forest/10 border-y border-forest/10">
          {service.items.map((item) => (
            <article key={item.title} className="grid gap-4 py-8 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <h2 className="font-display text-2xl font-semibold text-forest sm:text-3xl">{item.title}</h2>
                <p className="mt-2 max-w-2xl text-ink/75">{item.text}</p>
              </div>
              <QuoteButton service={service.title} item={item.title} />
            </article>
          ))}
        </div>
      </div>
    </>
  );
}
