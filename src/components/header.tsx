"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/quienes-somos", label: "Quiénes somos" },
  { href: "/servicios", label: "Servicios" },
  { href: "/contacto", label: "Contacto" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-[60] border-b border-forest/10 bg-cream/95 backdrop-blur-sm">
      <div className="h-[2px] bg-gold" />
      <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:h-[84px]">
        <Link href="/" className="relative z-[61] flex min-w-0 shrink items-center gap-2.5 sm:gap-3" onClick={() => setOpen(false)}>
          <BrandLogo priority className="h-11 w-11 shrink-0 sm:h-12 sm:w-12 md:h-14 md:w-14" />
          <span className="min-w-0">
            <span className="block font-display text-[20px] font-semibold leading-none tracking-[0.12em] text-forest sm:text-[22px] md:text-[26px]">
              MAFF
            </span>
            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.38em] text-gold sm:text-[10px]">Agro</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 text-[13px] font-semibold text-forest lg:flex">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "border-b-2 border-transparent pb-0.5 transition hover:text-leaf",
                pathname.startsWith(item.href) && "border-gold text-forest",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/contacto"
          className="hidden rounded-full bg-gold px-5 py-2 text-sm font-semibold text-forest transition hover:bg-[#b8902c] lg:inline-flex"
        >
          Contactanos
        </Link>

        <button
          type="button"
          className="relative z-[61] ml-auto flex h-11 w-11 items-center justify-center lg:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menú</span>
          <span className="flex h-4 w-[22px] flex-col justify-between">
            <span
              className={cn(
                "block h-[2px] w-full origin-center bg-forest transition duration-200",
                open && "translate-y-[7px] rotate-45",
              )}
            />
            <span className={cn("block h-[2px] w-full bg-forest transition duration-200", open && "scale-x-0 opacity-0")} />
            <span
              className={cn(
                "block h-[2px] w-full origin-center bg-forest transition duration-200",
                open && "-translate-y-[7px] -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      <div
        className={cn(
          "fixed inset-0 top-[72px] z-[59] bg-forest/40 transition lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        onClick={() => setOpen(false)}
      />

      <nav
        className={cn(
          "absolute left-0 right-0 top-full z-[60] origin-top border-b border-forest/10 bg-cream px-4 py-6 shadow-lg transition lg:hidden",
          open ? "visible scale-y-100 opacity-100" : "invisible scale-y-95 opacity-0",
        )}
      >
        <ul className="space-y-1">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "block px-1 py-3 text-lg font-semibold text-forest",
                  pathname.startsWith(item.href) && "text-leaf",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/contacto"
          className="mt-4 flex w-full items-center justify-center rounded-full bg-gold py-3 text-sm font-semibold text-forest"
          onClick={() => setOpen(false)}
        >
          Contactanos
        </Link>
      </nav>
    </header>
  );
}
