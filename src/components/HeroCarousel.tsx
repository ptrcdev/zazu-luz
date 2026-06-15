"use client";

import { useState, useEffect, useCallback, useRef } from "react";

const slides = [
  { src: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1699397878593-5JKX0LA4G99AUWH6QMNF/view.jpg?format=2500w", alt: "ZaZu Beach Club" },
  { src: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716456038358-YKZCFKDH9QGVF1AT60XM/Roof1.jpg?format=2500w", alt: "Rooftop sunset" },
  { src: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1762698377274-BQQXDF5O48P425PHQ8YG/IMG_7629.jpg?format=2500w", alt: "Dining at ZaZu" },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const tx = useRef(0);

  const next = useCallback(() => setCurrent((p) => (p + 1) % slides.length), []);
  const prev = useCallback(() => setCurrent((p) => (p - 1 + slides.length) % slides.length), []);

  useEffect(() => { const id = setInterval(next, 6000); return () => clearInterval(id); }, [next]);

  return (
    <section className="relative h-dvh min-h-[650px] overflow-hidden flex items-end"
      onTouchStart={(e) => { tx.current = e.changedTouches[0].screenX; }}
      onTouchEnd={(e) => { const d = tx.current - e.changedTouches[0].screenX; if (Math.abs(d) > 50) { if (d > 0) next(); else prev(); } }}
    >
      {slides.map((s, i) => (
        <div key={i} className={`hero-slide ${i === current ? "active" : ""}`}>
          <img src={s.src} alt={s.alt} loading={i === 0 ? "eager" : "lazy"} />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/60 via-[#1A1A2E]/20 to-transparent" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-16 md:pb-24">
        <div className="max-w-lg">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-0.5 w-8 bg-terracotta" />
            <span className="text-white/60 text-[12px] tracking-[0.25em] uppercase font-sans font-medium">Praia da Luz</span>
          </div>
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl text-white leading-[0.92] mb-4">
            ZaZu
            <br />
            <span className="italic">Beach Club</span>
          </h1>
          <p className="text-white/70 text-lg max-w-md leading-relaxed mb-8 font-sans font-light">
            Mediterranean meets Asia, right on the sand.
          </p>
          <div className="flex gap-4">
            <a href="/menu" className="bg-white text-text text-[13px] font-medium tracking-wide px-8 py-3.5 hover:bg-terracotta hover:text-white transition-all duration-300">
              Explore the Menu
            </a>
            <a href="tel:+351282013499" className="border border-white/30 text-white text-[13px] tracking-wide px-8 py-3.5 hover:bg-white/10 transition-all duration-300">
              Reserve
            </a>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 right-8 md:right-12 flex items-center gap-3 z-20">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className={`h-[2px] transition-all duration-500 cursor-pointer ${i === current ? "w-10 bg-terracotta" : "w-6 bg-white/30 hover:bg-white/50"}`}
            aria-label={`Slide ${i + 1}`} />
        ))}
        <span className="text-white/30 text-[12px] font-mono ml-2">{String(current + 1).padStart(2, "0")}/{String(slides.length).padStart(2, "0")}</span>
      </div>
    </section>
  );
}
