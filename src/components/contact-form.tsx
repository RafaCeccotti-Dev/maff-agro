"use client";

import { useState } from "react";

import { siteConfig } from "@/config/site";
import { services } from "@/lib/services";
import { quoteMessage, whatsappHref } from "@/lib/whatsapp";

export function ContactForm({ defaultService = "" }: { defaultService?: string }) {
  const [sent, setSent] = useState(false);

  function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const body = [
      quoteMessage(service || undefined),
      name && `Nombre: ${name}`,
      phone && `Teléfono: ${phone}`,
      email && `Mail: ${email}`,
      message && `Consulta: ${message}`,
    ]
      .filter(Boolean)
      .join("\n");

    const wa = whatsappHref(body);
    if (wa) {
      window.open(wa, "_blank", "noopener,noreferrer");
      setSent(true);
      return;
    }

    if (siteConfig.contactEmail) {
      const mailto = `mailto:${siteConfig.contactEmail}?subject=${encodeURIComponent("Consulta MAFF Agro")}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      setSent(true);
      return;
    }

    setSent(true);
  }

  if (sent) {
    return (
      <p className="rounded-2xl border border-leaf/30 bg-white p-6 text-forest">
        Gracias. Recibimos tu consulta.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-forest/10 bg-white p-6 shadow-sm">
      <label className="block text-sm font-medium text-forest">
        Nombre
        <input
          name="name"
          required
          className="mt-1 w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-ink outline-none focus:border-gold"
        />
      </label>
      <label className="block text-sm font-medium text-forest">
        Teléfono
        <input
          name="phone"
          className="mt-1 w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-ink outline-none focus:border-gold"
        />
      </label>
      <label className="block text-sm font-medium text-forest">
        Mail
        <input
          type="email"
          name="email"
          className="mt-1 w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-ink outline-none focus:border-gold"
        />
      </label>
      <label className="block text-sm font-medium text-forest">
        Servicio
        <select
          name="service"
          defaultValue={defaultService}
          className="mt-1 w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-ink outline-none focus:border-gold"
        >
          <option value="">Consulta general</option>
          {services.map((service) => (
            <option key={service.slug} value={service.title}>
              {service.title}
            </option>
          ))}
        </select>
      </label>
      <label className="block text-sm font-medium text-forest">
        Mensaje
        <textarea
          name="message"
          rows={4}
          className="mt-1 w-full rounded-xl border border-forest/15 bg-cream px-3 py-2 text-ink outline-none focus:border-gold"
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-full bg-forest px-5 py-3 text-sm font-semibold text-cream transition hover:bg-leaf"
      >
        Enviar consulta
      </button>
    </form>
  );
}
