import type { Metadata } from "next";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Rooftop Bar",
  description: "ZaZu's rooftop bar in Praia da Luz. Handcrafted cocktails, sunset views. Open 16:00 daily.",
  openGraph: { title: "Rooftop Bar · ZaZu Beach Club", description: "Handcrafted cocktails, sunset views. Open 16:00 daily.", url: "https://www.zazubeachcafe.com/rooftop" },
};

export default function RooftopPage() {
  return (
    <>
      <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
        <img src="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716456043773-TPD33A3QLUJE1XOULXRJ/Roof4.jpg?format=2500w" alt="ZaZu Rooftop" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/70 via-[#1A1A2E]/20 to-transparent" />
        <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-14 md:pb-20">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[2px] w-8 bg-terracotta" />
              <span className="text-white/50 text-[12px] tracking-[0.25em] uppercase font-sans font-medium">The Rooftop</span>
            </div>
            <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl text-white leading-[0.95] mb-4">
              Sky-high
              <br />
              <span className="italic text-gold">cocktails</span>
            </h1>
            <p className="text-white/70 text-lg max-w-md leading-relaxed mb-8 font-sans font-light">Handcrafted drinks, sunset views, good energy. Open daily at 16:00.</p>
            <div className="flex gap-4">
              <a href="/menu" className="bg-white text-text text-[13px] font-medium tracking-wide px-8 py-3.5 hover:bg-terracotta hover:text-white transition-all duration-300">Cocktail Menu</a>
              <a href="tel:+351282013499" className="border border-white/30 text-white text-[13px] tracking-wide px-8 py-3.5 hover:bg-white/10 transition-all">Book Now</a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Newly renovated</span>
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4">The ultimate rooftop</h2>
            <p className="text-foreground text-sm mt-3">Perched above Praia da Luz. Unwind, sip, and soak in the Algarve.</p>
          </div>
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 max-w-4xl mx-auto">
            {[
              { icon: "fa-cocktail", title: "Original Cocktails", desc: "From ZaZu Sunset to Espresso Martinis — every drink crafted with premium spirits." },
              { icon: "fa-sun", title: "Sunset Views", desc: "Watch the sun drop into the Atlantic from the best seat in Luz." },
              { icon: "fa-chair", title: "Lounge Seating", desc: "Comfortable seating made for long conversations and ocean breezes." },
              { icon: "fa-music", title: "Good Energy", desc: "Live music, great company, unmistakable rooftop atmosphere." },
            ].map((f, i) => (
              <ScrollReveal key={i} delay={i * 80}>
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 min-w-12 bg-text flex items-center justify-center text-terracotta text-lg">
                    <i className={`fas ${f.icon}`} />
                  </div>
                  <div>
                    <h4 className="font-serif text-xl text-text mb-1.5">{f.title}</h4>
                    <p className="text-foreground text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="h-[40vh] min-h-[300px] overflow-hidden">
        <img src="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716456038358-YKZCFKDH9QGVF1AT60XM/Roof1.jpg?format=2500w" alt="" className="w-full h-full object-cover" />
      </div>

      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-lg mx-auto mb-14">
            <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Views</span>
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4">From above</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {[
              { src: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716456048565-ASDQHPKAD8QIBOAOZMO7/Roof5.jpg?format=750w", alt: "Rooftop lounge" },
              { src: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1699397878593-5JKX0LA4G99AUWH6QMNF/view.jpg?format=750w", alt: "Sunset" },
              { src: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716557978111-JWECBDB8TJNJBLVS16W8/Rooftop.JPG?format=750w", alt: "Ocean view" },
            ].map((img, i) => (
              <div key={i} className="gallery-item">
                <img src={img.src} alt={img.alt} loading="lazy" />
                <div className="gallery-item-overlay"><span className="font-serif text-white">+</span></div>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a href="/gallery" className="inline-flex items-center gap-2 text-text text-[13px] tracking-wide border-b border-text/20 pb-0.5 hover:text-terracotta hover:border-terracotta transition-all duration-300">
              Full Gallery →
            </a>
          </div>
        </div>
      </section>

      <section className="bg-text text-white py-24 md:py-28">
        <div className="max-w-xl mx-auto px-8 text-center">
          <ScrollReveal>
            <span className="text-white/40 text-[12px] tracking-[0.2em] uppercase font-sans font-medium">See you up here</span>
            <h2 className="font-serif text-4xl md:text-5xl text-white leading-[1.05] mt-4 mb-6">Raise a glass with us</h2>
            <p className="text-white/50 text-sm mb-8">Opens at 16:00 daily. Come for the views, stay for the cocktails.</p>
            <div className="flex gap-4 justify-center">
              <a href="/menu" className="bg-white text-text text-[13px] tracking-wide px-8 py-4 hover:bg-terracotta hover:text-white transition-all duration-300">Cocktail Menu</a>
              <a href="tel:+351282013499" className="border border-white/30 text-white text-[13px] tracking-wide px-8 py-4 hover:bg-white/10 transition-all"><i className="fas fa-phone mr-2" />+351 282 013 499</a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
