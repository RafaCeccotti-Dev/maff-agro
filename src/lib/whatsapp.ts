import { siteConfig } from "@/config/site";

export function whatsappHref(message?: string) {
  const number = siteConfig.whatsapp.replace(/\D/g, "");
  if (!number) return null;
  const text = message ?? "Hola, quiero hacer una consulta a MAFF Agro.";
  return `https://api.whatsapp.com/send?phone=${number}&text=${encodeURIComponent(text)}`;
}

export function quoteMessage(service?: string, item?: string) {
  if (service && item) return `Hola, quiero cotizar ${service} — ${item}.`;
  if (service) return `Hola, quiero cotizar ${service}.`;
  return "Hola, quiero pedir una cotización a MAFF Agro.";
}
