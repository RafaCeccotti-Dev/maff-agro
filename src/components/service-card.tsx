import Image from "next/image";
import Link from "next/link";

import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/servicios/${service.slug}`}
      className="group flex items-center gap-4 rounded-2xl border border-forest/10 bg-cream/40 p-4 transition hover:-translate-y-0.5 hover:border-gold/50 hover:bg-cream hover:shadow-md"
    >
      <Image
        src={service.icon}
        alt=""
        width={160}
        height={160}
        unoptimized
        className="h-[88px] w-[88px] shrink-0 object-contain"
      />
      <div>
        <h3 className="font-display text-xl font-semibold tracking-wide text-forest group-hover:text-leaf">
          {service.title}
        </h3>
        <p className="mt-1 text-sm leading-snug text-ink/75">{service.short}</p>
      </div>
    </Link>
  );
}
