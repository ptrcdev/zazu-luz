import HeroCarousel from "@/components/HeroCarousel";
import ScrollReveal from "@/components/ScrollReveal";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <HeroCarousel />

      {/* ===== WELCOME ===== */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <div className="relative">
              <img
                src="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1699397979045-SLHMXW5WD9NFAT7MANJH/zazubinnen.jpg?format=1000w"
                alt="ZaZu interior"
                className="w-full h-[500px] md:h-[650px] object-cover"
              />
            </div>
            <ScrollReveal>
              <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Since 2019</span>
              <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-text leading-[1.05] mt-4 mb-6">
                A beach club
                <br />
                <span className="italic text-terracotta">for everyone</span>
              </h2>
              <p className="text-foreground leading-relaxed mb-4">
                Right on the edge of Praia da Luz, ZaZu is where the Mediterranean meets Asia. Fresh ceviche, punchy Pad Thai, grilled octopus, and our legendary Chocolate Bomb — all made from scratch.
              </p>
              <p className="text-foreground leading-relaxed mb-8">
                We&apos;re also home to <strong className="text-text">Boaty&apos;s Tapas Cafe</strong> on the ground floor — tapas and drinks under the grapevines, beachfront.
              </p>
              <Link href="/gallery" className="inline-flex items-center gap-2 text-text text-[13px] tracking-wide border-b border-text/20 pb-0.5 hover:text-terracotta hover:border-terracotta transition-all duration-300">
                See the space →
              </Link>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== FULL-BLEED IMAGE BREAK ===== */}
      <div className="h-[50vh] min-h-[400px] overflow-hidden">
        <img src="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716557978111-JWECBDB8TJNJBLVS16W8/Rooftop.JPG?format=2500w" alt="" className="w-full h-full object-cover" />
      </div>

      {/* ===== FEATURES ===== */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">The Experience</span>
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4">Three sides of ZaZu</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-10">
            {[
              { img: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716559046898-CJJDQA29RKTW6YAOO04Z/Burrata_1.jpg?format=750w", title: "Restaurant", desc: "Mediterranean & Asian dishes, indoor and terrace seating with ocean views.", link: "/menu", label: "View the Menu" },
              { img: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716456037982-ACXAL7P26Q7Y0BGXN37Y/Roof2.jpg?format=750w", title: "Rooftop Bar", desc: "Newly renovated cocktail bar with sunset panoramas. Opens at 16:00.", link: "/rooftop", label: "Explore the Rooftop" },
              { img: "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1699397878593-5JKX0LA4G99AUWH6QMNF/view.jpg?format=750w", title: "Beachfront", desc: "Right on the Praia da Luz promenade. Steps from the sand.", link: "/contact", label: "Find Us" },
            ].map((card, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="group">
                  <div className="overflow-hidden mb-5">
                    <img src={card.img} alt={card.title} className="w-full h-72 object-cover group-hover:scale-[1.02] transition-all duration-700" />
                  </div>
                  <h3 className="font-serif text-2xl text-text mb-2">{card.title}</h3>
                  <p className="text-foreground text-sm leading-relaxed mb-4">{card.desc}</p>
                  <Link href={card.link} className="inline-flex items-center gap-1 text-text text-[13px] tracking-wide border-b border-text/20 pb-0.5 hover:text-terracotta hover:border-terracotta transition-all duration-300 group/link">
                    {card.label} <span className="group-hover/link:translate-x-1 transition-transform">→</span>
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FULL-BLEED IMAGE BREAK ===== */}
      <div className="h-[40vh] min-h-[300px] overflow-hidden">
        <img src="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716456043167-SWL1Q9CEYO8MBVSY6SUS/Roof3.jpg?format=2500w" alt="" className="w-full h-full object-cover" />
      </div>

      {/* ===== TESTIMONIALS ===== */}
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Reviews</span>
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4">What people say</h2>
            <p className="text-foreground text-sm mt-3">4.6 across Google & TripAdvisor</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { text: "Food was incredible! You must order the ceviche — it was the best I've ever tried. Delicious cocktails. The rooftop bar is perfect after dinner.", author: "Sarah M.", source: "TripAdvisor" },
              { text: "Best restaurant in Luz! Food was awesome, interior was superb, staff were so friendly. We went back after the first time. Outstanding.", author: "James K.", source: "Google" },
              { text: "Fantastic experience. Service was attentive and professional. Best ceviche we've ever had, followed by prawns and tuna. Can't recommend enough.", author: "Anna & Tom", source: "TripAdvisor" },
            ].map((t, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="p-0">
                  <div className="text-terracotta/60 text-sm tracking-widest mb-4">★★★★★</div>
                  <blockquote className="font-serif text-lg italic leading-relaxed text-text mb-6">
                    &ldquo;{t.text}&rdquo;
                  </blockquote>
                  <div className="font-medium text-sm text-text">{t.author}</div>
                  <div className="text-[12px] text-foreground mt-0.5">{t.source}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== RESERVATION ===== */}
      <section className="pb-28 md:pb-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
            <ScrollReveal>
              <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Reservations</span>
              <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4 mb-6">
                Book your
                <br />
                <span className="italic text-terracotta">table</span>
              </h2>
              <p className="text-foreground leading-relaxed mb-6">Call to reserve the best table with ocean views. Romantic dinners, family gatherings, or a sunset cocktail — we&apos;ve got the spot.</p>
              <p className="text-foreground mb-8">Last reservations 20:30. Tue&ndash;Sun from 12:30. Walk-ins welcome.</p>
              <a href="tel:+351282013499" className="inline-flex items-center gap-3 bg-text text-bg text-[13px] tracking-wide px-8 py-4 hover:bg-terracotta transition-all duration-300">
                <i className="fas fa-phone-alt" />
                +351 282 013 499
              </a>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="border border-soft p-8 md:p-10">
                <h3 className="font-serif text-xl text-text mb-2">Quick message</h3>
                <p className="text-foreground text-sm mb-6">Prefer email? We&apos;ll get back to you promptly.</p>
                <form action="https://formspree.io/f/info@zazubeachcafe.com" method="POST" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" name="name" placeholder="Name" required className="w-full px-4 py-3 bg-bg border border-soft text-text text-sm placeholder:text-foreground/50 focus:outline-none focus:border-terracotta transition-colors" />
                    <input type="email" name="email" placeholder="Email" required className="w-full px-4 py-3 bg-bg border border-soft text-text text-sm placeholder:text-foreground/50 focus:outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <textarea name="message" rows={4} placeholder="Date, time, guests, requests..." required className="w-full px-4 py-3 bg-bg border border-soft text-text text-sm placeholder:text-foreground/50 focus:outline-none focus:border-terracotta transition-colors resize-none" />
                  <button type="submit" className="bg-text text-bg text-[13px] tracking-wide px-8 py-3.5 hover:bg-terracotta transition-all duration-300 inline-flex items-center gap-2">
                    <i className="fas fa-paper-plane text-xs" />
                    Send
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
