import Link from "next/link";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";
import { quoteMessage, whatsappHref } from "@/lib/whatsapp";

export function QuoteButton({
  service,
  item,
  className,
  children = "Pedí cotización",
  ...props
}: {
  service?: string;
  item?: string;
  className?: string;
  children?: React.ReactNode;
} & Omit<ComponentProps<typeof Link>, "href">) {
  const wa = whatsappHref(quoteMessage(service, item));
  const href = wa ?? `/contacto${service ? `?servicio=${encodeURIComponent(service)}` : ""}`;

  return (
    <Link
      href={href}
      target={wa ? "_blank" : undefined}
      rel={wa ? "noopener noreferrer" : undefined}
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-7 py-2.5 text-sm font-semibold text-forest shadow-sm transition hover:bg-[#b8902c]",
        className,
      )}
      {...props}
    >
      {children}
    </Link>
  );
}
