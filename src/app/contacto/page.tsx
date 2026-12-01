import type { Metadata } from "next";
import { Suspense } from "react";

import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "Contacto" };

export default function ContactoPage() {
  return (
    <div className="mx-auto flex min-h-[calc(100svh-84px)] w-full max-w-2xl flex-col px-5 py-14 sm:px-6 sm:py-20 lg:py-24">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">Contactanos</p>
      <h1 className="font-display mt-3 text-[2.35rem] font-semibold leading-none text-forest sm:text-5xl lg:text-[56px]">
        Formulario de Contacto
      </h1>
      <div className="mt-12">
        <Suspense>
          <ContactForm />
        </Suspense>
      </div>
    </div>
  );
}
