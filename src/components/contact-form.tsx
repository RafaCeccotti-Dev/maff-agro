"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";

type Status = "idle" | "sending" | "success" | "error";

const underline =
  "w-full appearance-none rounded-none border-0 border-b border-forest/30 bg-transparent px-0 py-2.5 text-[16px] text-forest outline-none transition placeholder:text-forest placeholder:opacity-90 focus:border-gold";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const name = String(data.get("name") ?? "").trim();
      const email = String(data.get("email") ?? "").trim();
      const phone = String(data.get("phone") ?? "").trim();
      const localidad = String(data.get("localidad") ?? "").trim();
      const provincia = String(data.get("provincia") ?? "").trim();
      const message = String(data.get("message") ?? "").trim();
      const company = String(data.get("company") ?? "").trim();

      if (company) {
        setStatus("success");
        form.reset();
        return;
      }

      const inbox = siteConfig.contactEmail.trim();
      const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(inbox)}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          telefono: phone,
          localidad,
          provincia,
          mensaje: message || "—",
          _subject: `MAFF Agro — consulta de ${name}`,
          _template: "table",
          _captcha: "false",
          _replyto: email,
        }),
        signal: AbortSignal.timeout(20000),
      });

      const json = (await response.json().catch(() => ({}))) as {
        error?: string;
        message?: string;
        success?: string | boolean;
      };
      const text = `${json.error ?? ""} ${json.message ?? ""}`;
      if (/activate|confirm/i.test(text) || /activate|confirm/i.test(JSON.stringify(json))) {
        throw new Error(
          "Hay que confirmar el correo de MAFF. Que Mauri revise Gmail (y spam) de maffagro1@gmail.com y toque el link de FormSubmit.",
        );
      }
      if (!response.ok || json.success === false || json.success === "false") {
        throw new Error(json.message || json.error || "No se pudo enviar. Probá de nuevo en un momento.");
      }
      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      const name = err instanceof Error ? err.name : "";
      if (name === "TimeoutError" || name === "AbortError") {
        setError("El envío tardó demasiado. Probá de nuevo en un momento.");
      } else {
        setError(err instanceof Error ? err.message : "No se pudo enviar.");
      }
    }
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
    <form onSubmit={onSubmit} className="max-w-xl pb-20 sm:pb-0">
      <label className="sr-only" htmlFor="company">
        Empresa
        <input id="company" name="company" tabIndex={-1} autoComplete="off" className="hidden" />
      </label>

      <label className="block">
        <span className="sr-only">Nombre Completo</span>
        <input name="name" required className={underline} placeholder="Nombre Completo" autoComplete="name" />
      </label>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">E-mail</span>
          <input type="email" name="email" required className={underline} placeholder="E-mail" autoComplete="email" />
        </label>
        <label className="block">
          <span className="sr-only">Teléfono</span>
          <input name="phone" required className={underline} placeholder="Teléfono" inputMode="tel" autoComplete="tel" />
        </label>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <label className="block">
          <span className="sr-only">Localidad</span>
          <input name="localidad" required className={underline} placeholder="Localidad" autoComplete="address-level2" />
        </label>
        <label className="block">
          <span className="sr-only">Provincia</span>
          <input name="provincia" required className={underline} placeholder="Provincia" autoComplete="address-level1" />
        </label>
      </div>

      <label className="mt-6 block">
        <span className="sr-only">Mensaje</span>
        <textarea name="message" rows={3} className={`${underline} resize-y`} placeholder="Mensaje" />
      </label>

      {error ? <p className="mt-4 text-sm font-medium text-red-800">{error}</p> : null}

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
