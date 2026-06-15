import Link from "next/link";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-text text-white/60 py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          <div className="col-span-2 md:col-span-1">
            <img src="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1586904124398-XDDMD54FUDIA8TZPK2KJ/Attachment-1+%282%29.png?format=300w" alt="" className="h-10 w-auto brightness-0 invert opacity-60 mb-4" />
            <p className="text-sm leading-relaxed text-white/35 max-w-xs">Mediterranean & Asian on Praia da Luz. Rooftop cocktails. Open Tue–Sun.</p>
          </div>
          <div>
            <h4 className="font-serif text-white text-lg mb-4">Links</h4>
            <div className="space-y-2 text-sm">
              {["Home", "Menu", "Gallery", "Rooftop", "Contact"].map((l) => {
                const href = l === "Home" ? "/" : `/${l.toLowerCase()}`;
                return <Link key={l} href={href} className="block text-white/40 hover:text-gold transition-colors">{l}</Link>;
              })}
            </div>
          </div>
          <div>
            <h4 className="font-serif text-white text-lg mb-4">Hours</h4>
            <div className="space-y-1.5 text-sm text-white/40">
              <p>Mon <span className="float-right text-white/20">Closed</span></p>
              <p>Tue–Sun <span className="float-right text-white/70">12:30–23:00</span></p>
              <p className="text-xs text-white/20 mt-3">Rooftop from 16:00</p>
            </div>
          </div>
          <div>
            <h4 className="font-serif text-white text-lg mb-4">Connect</h4>
            <div className="space-y-2 text-sm">
              <a href="tel:+351282013499" className="block text-white/40 hover:text-gold transition-colors">+351 282 013 499</a>
              <a href="mailto:info@zazubeachcafe.com" className="block text-white/40 hover:text-gold transition-colors">info@zazubeachcafe.com</a>
              <div className="flex gap-3 pt-2">
                {[
                  { href: "https://www.instagram.com/zazubeachclub/", label: "IG" },
                  { href: "https://www.facebook.com/ZaZu-Beach-Club-108833467320189/", label: "FB" },
                  { href: "https://www.tripadvisor.com/Restaurant_Review-g776012-d20263094-Reviews-ZaZu_Beach_Club-Luz_Faro_District_Algarve.html", label: "TA" },
                ].map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener" className="text-white/30 hover:text-gold text-xs tracking-wider uppercase transition-colors">{s.label}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-6 text-[12px] text-white/20 flex flex-col md:flex-row justify-between gap-2">
          <span>&copy; {year} ZaZu Beach Club</span>
          <span>Sister spot: <a href="https://boatystapascafe.com" target="_blank" rel="noopener" className="text-white/40 hover:text-gold transition-colors">Boaty&apos;s Tapas Cafe →</a></span>
        </div>
      </div>
    </footer>
  );
}
