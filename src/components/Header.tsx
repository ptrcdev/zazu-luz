"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/gallery", label: "Gallery" },
  { href: "/rooftop", label: "Rooftop" },
  { href: "/contact", label: "Contact" },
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
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-bg/90 backdrop-blur-xl py-3" : "bg-transparent py-5"}`}>
        <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1586904124398-XDDMD54FUDIA8TZPK2KJ/Attachment-1+%282%29.png?format=300w"
              alt="ZaZu"
              className={`transition-all duration-500 ${scrolled ? "h-8" : "h-9"} w-auto brightness-0`}
            />
            <span className="font-serif text-text text-lg tracking-wider">ZaZu</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={`px-4 py-2 text-[13px] tracking-wide transition-colors duration-300 ${pathname === l.href ? "text-terracotta" : "text-text/60 hover:text-text"}`}>
                {l.label}
              </Link>
            ))}
            <a href="tel:+351282013499" className="ml-6 bg-text text-bg text-[13px] px-6 py-2.5 hover:bg-terracotta transition-all duration-300">
              Book Now
            </a>
          </nav>

          <button onClick={() => { setOpen((p) => { document.body.style.overflow = p ? "" : "hidden"; return !p; }); }} className="md:hidden flex flex-col gap-1 p-2 z-[60]" aria-label="Menu">
            <span className={`block w-6 h-[2px] bg-text transition-all duration-300 ${open ? "rotate-45 translate-y-[6px]" : ""}`} />
            <span className={`block w-6 h-[2px] bg-text transition-all duration-300 ${open ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-[2px] bg-text transition-all duration-300 ${open ? "-rotate-45 -translate-y-[6px]" : ""}`} />
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 bg-bg z-[55] flex flex-col items-center justify-center gap-8 transition-all duration-500 ${open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
        {links.map((l) => (
          <Link key={l.href} href={l.href} onClick={close} className={`font-serif text-4xl md:text-5xl tracking-wide transition-all duration-300 ${pathname === l.href ? "text-terracotta" : "text-text/60 hover:text-text"}`}>
            {l.label}
          </Link>
        ))}
        <a href="tel:+351282013499" onClick={close} className="mt-4 bg-text text-bg text-sm tracking-wider px-10 py-4 hover:bg-terracotta transition-all duration-300">
          +351 282 013 499
        </a>
      </div>
    </>
  );
}
