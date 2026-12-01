"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

const slides = [
  { src: "/slides/campo.jpg", alt: "Lotes y silos al atardecer" },
  { src: "/slides/ganaderia.jpg", alt: "Hacienda en pastura" },
  { src: "/slides/cosecha.jpg", alt: "Cosecha en el campo" },
  { src: "/slides/silos.jpg", alt: "Silos y cultivo" },
];

export function HeroSlider({ children }: { children: React.ReactNode }) {
  const [index, setIndex] = useState(0);
  const touchX = useRef<number | null>(null);
  const paused = useRef(false);

  const go = useCallback((next: number) => {
    const total = slides.length;
    setIndex(((next % total) + total) % total);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (!paused.current) go(index + 1);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [go, index]);

  return (
    <section
      className="relative min-h-[70svh] overflow-hidden md:min-h-[88vh]"
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
      onTouchStart={(event) => {
        touchX.current = event.touches[0]?.clientX ?? null;
        paused.current = true;
      }}
      onTouchEnd={(event) => {
        const start = touchX.current;
        const end = event.changedTouches[0]?.clientX;
        touchX.current = null;
        paused.current = false;
        if (start == null || end == null) return;
        const delta = start - end;
        if (delta > 40) go(index + 1);
        if (delta < -40) go(index - 1);
      }}
    >
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            quality={100}
            unoptimized
            sizes="100vw"
            className={`object-cover transition-transform duration-[7000ms] ease-out ${
              i === index ? "scale-105" : "scale-100"
            }`}
          />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-r from-forest/70 via-forest/25 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest/75 via-transparent to-black/20" />

      <div className="relative z-10 mx-auto flex min-h-[70svh] max-w-6xl flex-col justify-end px-4 pb-20 pt-24 sm:px-6 md:min-h-[88vh] md:px-16 md:pb-24">
        {children}
      </div>

      <button
        type="button"
        aria-label="Foto anterior"
        onClick={() => go(index - 1)}
        className="absolute left-4 top-[42%] z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-cream backdrop-blur-sm transition hover:bg-black/40 xl:flex"
      >
        <Chevron dir="left" />
      </button>
      <button
        type="button"
        aria-label="Foto siguiente"
        onClick={() => go(index + 1)}
        className="absolute right-4 top-[42%] z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/25 text-cream backdrop-blur-sm transition hover:bg-black/40 xl:flex"
      >
        <Chevron dir="right" />
      </button>

      <div className="absolute bottom-6 left-0 right-0 z-20 flex justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            aria-label={`Ir a foto ${i + 1}`}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${
              i === index ? "w-8 bg-gold" : "w-2 bg-cream/55 hover:bg-cream"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      {dir === "left" ? (
        <path d="M15 5 8 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
      ) : (
        <path d="m9 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}
