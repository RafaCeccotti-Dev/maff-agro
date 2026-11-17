"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { BrandLogo } from "@/components/brand-logo";
import { QuoteButton } from "@/components/quote-button";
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
    <header className="sticky top-0 z-[60] border-b border-forest/10 bg-cream shadow-[0_1px_0_rgba(196,160,53,0.45)]">
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 md:h-[88px]">
        <Link href="/" className="relative z-[61] flex shrink-0 items-center" onClick={() => setOpen(false)}>
          <BrandLogo priority className="h-[64px] w-[64px] md:h-[80px] md:w-[80px]" />
        </Link>

        <nav className="hidden items-center gap-8 text-[15px] font-semibold tracking-wide text-forest md:flex">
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

        <div className="hidden md:block">
          <QuoteButton className="bg-forest px-6 text-cream hover:bg-leaf">WhatsApp</QuoteButton>
        </div>

        <button
          type="button"
          className="relative z-[61] ml-auto flex h-11 w-11 items-center justify-center md:hidden"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">Menú</span>
          <span className="flex h-4 w-[22px] flex-col justify-between">
            <span
              className={cn(
                "block h-[2px] w-full origin-center rounded-full bg-forest transition duration-200",
                open && "translate-y-[7px] rotate-45",
              )}
            />
            <span
              className={cn(
                "block h-[2px] w-full rounded-full bg-forest transition duration-200",
                open && "scale-x-0 opacity-0",
              )}
            />
            <span
              className={cn(
                "block h-[2px] w-full origin-center rounded-full bg-forest transition duration-200",
                open && "-translate-y-[7px] -rotate-45",
              )}
            />
          </span>
        </button>
      </div>

      <div
        className={cn(
          "fixed inset-0 top-[72px] z-[59] bg-forest/40 transition md:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
        onClick={() => setOpen(false)}
      />

      <nav
        className={cn(
          "absolute left-0 right-0 top-full z-[60] origin-top border-b border-forest/10 bg-cream px-4 py-6 shadow-lg transition md:hidden",
          open ? "visible scale-y-100 opacity-100" : "invisible scale-y-95 opacity-0",
        )}
      >
        <ul className="space-y-1">
          {nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={cn(
                  "block rounded-xl px-3 py-3 text-lg font-semibold text-forest",
                  pathname.startsWith(item.href) && "bg-forest/5 text-leaf",
                )}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <QuoteButton className="mt-4 w-full bg-forest text-cream hover:bg-leaf" onClick={() => setOpen(false)}>
          WhatsApp
        </QuoteButton>
      </nav>
    </header>
  );
}
