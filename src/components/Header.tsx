"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const leftLinks = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Restaurant" },
  { href: "/rooftop", label: "Rooftop" },
];

const rightLinks = [
  { href: "/contact", label: "Contact" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Jobs" },
  // { href: "https://boatystapascafe.com", label: "Boatys Tapas", external: true },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => { setOpen(false); document.body.style.overflow = ""; };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 py-20 transition-all duration-500 ${scrolled ? "bg-[#1A1A2E]/70 backdrop-blur-xl py-6!" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <nav className="hidden lg:flex items-center gap-6">
            {leftLinks.map((l) => (
              <Link key={l.href + l.label} href={l.href} className={`text-[24px] font-bold tracking-[0.2em] font-serif uppercase transition-colors duration-300 ${pathname === l.href ? "text-white" : "text-white/60 hover:text-white"} ${scrolled ? "text-[16px]!" : "text-[24px]"}`}>
                {l.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center">
            <img
              src="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1586904124398-XDDMD54FUDIA8TZPK2KJ/Attachment-1+%282%29.png?format=300w"
              alt="ZaZu Beach Club"
              className={`transition-all duration-500 ${scrolled ? "h-16" : "h-40"} w-auto brightness-0 invert`}
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {rightLinks.map((l) => (
              l.external ? (
                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="text-[11px] tracking-[0.2em] uppercase font-sans text-white/60 hover:text-white transition-colors duration-300">
                  {l.label}
                </a>
              ) : (
                <Link key={l.href + l.label} href={l.href} className={`text-[24px] font-serif font-bold tracking-[0.2em] uppercase font-sans transition-colors duration-300 ${pathname === l.href ? "text-white" : "text-white/60 hover:text-white"} ${scrolled ? "text-[16px]!" : "text-[24px]"}`}>
                  {l.label}
                </Link>
              )
            ))}
          </nav>

          <button onClick={() => { setOpen((p) => { document.body.style.overflow = p ? "" : "hidden"; return !p; }); }} className="lg:hidden flex flex-col gap-1 p-2 z-[60]" aria-label="Menu">
            <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${open ? "rotate-45 translate-y-[6px]" : ""}`} />
            <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-[2px] bg-white transition-all duration-300 ${open ? "-rotate-45 -translate-y-[6px]" : ""}`} />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 bg-[#1A1A2E] z-[55] flex flex-col items-center justify-center gap-8 transition-all duration-500 ${open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
        {[...leftLinks, ...rightLinks.filter(l => !l.external)].map((l) => (
          <Link key={l.href + l.label} href={l.href} onClick={close} className={`font-serif text-4xl md:text-5xl tracking-wide transition-all duration-300 ${pathname === l.href ? "text-terracotta" : "text-white/60 hover:text-white"}`}>
            {l.label}
          </Link>
        ))}
        <a href="https://boatystapascafe.com" target="_blank" rel="noopener noreferrer" onClick={close} className="font-serif text-4xl md:text-5xl tracking-wide text-white/60 hover:text-white transition-all duration-300">
          Boatys Tapas
        </a>
        <a href="tel:+351282013499" onClick={close} className="mt-4 bg-white text-[#1A1A2E] text-sm tracking-wider px-10 py-4 hover:bg-terracotta hover:text-white transition-all duration-300">
          +351 282 013 499
        </a>
      </div>
    </>
  );
}
