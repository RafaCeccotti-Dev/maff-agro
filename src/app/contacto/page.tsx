import type { Metadata } from "next";

import { ContactForm } from "@/components/contact-form";
import { QuoteButton } from "@/components/quote-button";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactoPage({
  searchParams,
}: {
  searchParams: { servicio?: string };
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
      <h1 className="font-display text-4xl font-semibold text-forest sm:text-5xl">Contacto</h1>
      <p className="mt-3 text-ink/75">WhatsApp para lo inmediato. El formulario si preferís dejar la consulta por escrito.</p>
      {siteConfig.locationLabel ? <p className="mt-2 text-sm text-forest/80">{siteConfig.locationLabel}</p> : null}
      <div className="mt-6">
        <QuoteButton>WhatsApp</QuoteButton>
      </div>
      <div className="mt-10">
        <ContactForm defaultService={searchParams.servicio} />
      </div>
    </div>
  );
}
