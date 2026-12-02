"use client";

import { useState } from "react";

import { siteConfig } from "@/config/site";

type Status = "idle" | "sending" | "success";

const underline =
  "w-full appearance-none rounded-none border-0 border-b border-forest/30 bg-transparent px-0 py-2.5 text-[16px] text-forest outline-none transition placeholder:text-forest placeholder:opacity-90 focus:border-gold";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_honey") ?? "").trim()) {
      setStatus("success");
      return;
    }

    const inbox = siteConfig.contactEmail.trim();
    const body = new URLSearchParams();
    data.forEach((value, key) => body.append(key, String(value)));

    setStatus("sending");
    fetch(`https://formsubmit.co/${encodeURIComponent(inbox)}`, {
      method: "POST",
      body,
      mode: "no-cors",
      keepalive: true,
    }).catch(() => {});
    setStatus("success");
    form.reset();
  }

  if (status === "success") {
    return (
      <div className="py-8 text-forest">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">Consulta enviada</p>
        <p className="font-display mt-2 text-3xl">Gracias. Te respondemos a la brevedad.</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="max-w-xl pb-8">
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
          disabled={status === "sending"}
          className="rounded-full bg-gold px-10 py-2.5 text-base font-semibold text-white shadow-sm transition hover:bg-[#b8902c] disabled:opacity-60"
        >
          {status === "sending" ? "Enviando…" : "Enviar"}
        </button>
      </div>
    </form>
  );
}
