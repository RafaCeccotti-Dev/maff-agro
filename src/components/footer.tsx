import Link from "next/link";

import { BrandLogo } from "@/components/brand-logo";
import { siteConfig } from "@/config/site";
import { services } from "@/lib/services";

export function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-forest text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <div className="mb-4 inline-flex rounded-2xl bg-cream p-2">
            <BrandLogo className="h-[72px] w-[72px]" />
          </div>
          <p className="font-display text-2xl tracking-wide">{siteConfig.name}</p>
          <p className="mt-2 max-w-xs text-sm text-cream/75">{siteConfig.description}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Servicios</p>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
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
          <p className="text-sm font-semibold uppercase tracking-widest text-gold">Contacto</p>
          <ul className="mt-3 space-y-2 text-sm text-cream/80">
            <li>
              <Link href="/contacto" className="hover:text-cream">
                Pedí cotización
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
            {siteConfig.locationLabel ? <li>{siteConfig.locationLabel}</li> : null}
          </ul>
        </div>
      </div>
      <p className="border-t border-cream/10 py-4 text-center text-xs text-cream/50">{siteConfig.name}</p>
    </footer>
  );
}
