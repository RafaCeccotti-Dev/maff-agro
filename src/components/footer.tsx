import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { siteConfig } from "@/config/site";
import { services } from "@/lib/services";

export function Footer() {
  return (
    <footer className="bg-forest text-cream">
      <div className="h-[2px] bg-gold" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <div className="mb-5 inline-flex bg-cream p-2">
            <BrandLogo className="h-16 w-16" />
          </div>
          <p className="font-display text-3xl tracking-[0.08em]">{siteConfig.name}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">{siteConfig.description}</p>
          {siteConfig.locationLabel ? (
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">{siteConfig.locationLabel}</p>
          ) : null}
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Servicios</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/servicios/${service.slug}`} className="hover:text-cream">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">Contacto</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/80">
            <li>
              <Link href="/contacto" className="hover:text-cream">
                Formulario de contacto
              </Link>
            </li>
            {siteConfig.instagram ? (
              <li>
                <a href={siteConfig.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                  Instagram
                </a>
              </li>
            ) : null}
            {siteConfig.facebook ? (
              <li>
                <a href={siteConfig.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-cream">
                  Facebook
                </a>
              </li>
            ) : null}
          </ul>
        </div>
      </div>
      <p className="border-t border-cream/10 py-4 text-center text-[11px] tracking-wide text-cream/45">
        {siteConfig.name} · Ceres
      </p>
    </footer>
  );
}
