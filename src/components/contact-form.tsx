"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

import { siteConfig } from "@/config/site";

const underline =
  "w-full appearance-none rounded-none border-0 border-b border-forest/30 bg-transparent px-0 py-2.5 text-[16px] text-forest outline-none transition placeholder:text-forest placeholder:opacity-90 focus:border-gold";

export function ContactForm() {
  const params = useSearchParams();
  const [nextUrl, setNextUrl] = useState("https://maff-agro.vercel.app/contacto?enviado=1");

  useEffect(() => {
    setNextUrl(`${window.location.origin}/contacto?enviado=1`);
  }, []);

  if (params.get("enviado") === "1") {
    return (
      <div className="py-8 text-forest">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Consulta enviada</p>
        <p className="font-display mt-2 text-3xl">Gracias. Te respondemos a la brevedad.</p>
      </div>
    );
  }

  const inbox = siteConfig.contactEmail.trim();

  return (
    <form action={`https://formsubmit.co/${encodeURIComponent(inbox)}`} method="POST" className="max-w-xl pb-20 sm:pb-0">
      <input type="hidden" name="_next" value={nextUrl} />
      <input type="hidden" name="_subject" value="MAFF Agro — consulta web" />
      <input type="hidden" name="_template" value="table" />
      <input type="hidden" name="_captcha" value="false" />
      <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />

      <label className="block">
        <span className="sr-only">Nombre Completo</span>
        <input name="Nombre" required className={underline} placeholder="Nombre Completo" autoComplete="name" />
      </label>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">E-mail</span>
          <input type="email" name="email" required className={underline} placeholder="E-mail" autoComplete="email" />
        </label>
        <label className="block">
          <span className="sr-only">Teléfono</span>
          <input name="Teléfono" required className={underline} placeholder="Teléfono" inputMode="tel" autoComplete="tel" />
        </label>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Localidad</span>
          <input name="Localidad" required className={underline} placeholder="Localidad" autoComplete="address-level2" />
        </label>
        <label className="block">
          <span className="sr-only">Provincia</span>
          <input name="Provincia" required className={underline} placeholder="Provincia" autoComplete="address-level1" />
        </label>
      </div>

      <label className="mt-6 block">
        <span className="sr-only">Mensaje</span>
        <textarea name="Mensaje" rows={3} className={`${underline} resize-y`} placeholder="Mensaje" />
      </label>

      <div className="mt-8 flex justify-end">
        <button
          type="submit"
          className="rounded-full bg-gold px-10 py-2.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#b8902c]"
        >
          Enviar
        </button>
      </div>
    </form>
  );
}
