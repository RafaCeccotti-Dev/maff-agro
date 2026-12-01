import Image from "next/image";
import Link from "next/link";

import type { Service } from "@/lib/services";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/servicios/${service.slug}`}
      className="group relative block min-h-[240px] overflow-hidden sm:min-h-[300px]"
    >
      <Image
        src={service.photo}
        alt=""
        fill
        quality={100}
        unoptimized
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/50 to-black/10" />
      <div className="relative flex min-h-[240px] flex-col justify-end p-5 sm:min-h-[300px] sm:p-6">
        <p className="font-display text-lg tracking-[0.22em] text-gold">{service.n}</p>
        <h3 className="font-display mt-1 text-[1.65rem] leading-none tracking-wide text-cream sm:text-[28px]">
          {service.title}
        </h3>
        <p className="mt-2 max-w-xs text-sm leading-snug text-cream/80">{service.short}</p>
      </div>
    </Link>
  );
}
