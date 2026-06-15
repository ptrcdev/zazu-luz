import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact ZaZu Beach Club. +351 282 013 499. Av. dos Pescadores 130, Praia da Luz.",
  openGraph: { title: "Contact · ZaZu Beach Club", description: "Get in touch. Reserve your table, find our location.", url: "https://www.zazubeachcafe.com/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact" subtitle="We'd love to hear from you" imgSrc="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1762698381628-BG6R52CM35FCMIFXIYNW/IMG_7487.jpg?format=1500w" />

      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20">
            <ScrollReveal>
              <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Visit us</span>
              <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4 mb-8">Find ZaZu</h2>
              <div className="space-y-5">
                {[
                  { icon: "fa-map-marker-alt", label: "Address", value: "Av. dos Pescadores 130, 8600-130 Luz", href: "https://maps.google.com/?q=Av.+dos+Pescadores+130+8600-130+Luz" },
                  { icon: "fa-phone-alt", label: "Phone", value: "+351 282 013 499", href: "tel:+351282013499" },
                  { icon: "fa-envelope", label: "Email", value: "info@zazubeachcafe.com", href: "mailto:info@zazubeachcafe.com" },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-center">
                    <div className="w-10 h-10 min-w-10 bg-text flex items-center justify-center text-terracotta text-sm"><i className={`fas ${item.icon}`} /></div>
                    <div>
                      <h4 className="text-[11px] tracking-wider uppercase text-foreground font-medium">{item.label}</h4>
                      <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener" className="font-serif text-lg text-text hover:text-terracotta transition-colors">{item.value}</a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10 border border-soft p-6">
                <h4 className="font-serif text-lg text-text mb-4">Hours</h4>
                <div className="space-y-2 text-sm">
                  {[
                    { d: "Monday", h: "Closed" },
                    { d: "Tuesday", h: "12:30 – 23:00" },
                    { d: "Wednesday", h: "12:30 – 23:00" },
                    { d: "Thursday", h: "12:30 – 23:00" },
                    { d: "Friday", h: "12:30 – 23:00" },
                    { d: "Saturday", h: "12:30 – 23:00" },
                    { d: "Sunday", h: "12:30 – 23:00" },
                  ].map((row) => (
                    <div key={row.d} className="flex justify-between border-b border-soft/50 pb-2">
                      <span className="text-foreground">{row.d}</span>
                      <span className={row.h === "Closed" ? "text-terracotta/70" : "text-text"}>{row.h}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-foreground mt-3">Rooftop from 16:00 · Last food 20:30</p>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="border border-soft p-8 md:p-10">
                <h3 className="font-serif text-xl text-text mb-2">Send a message</h3>
                <p className="text-foreground text-sm mb-6">For reservations, call. For everything else, message us.</p>
                <form action="https://formspree.io/f/info@zazubeachcafe.com" method="POST" className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" name="name" placeholder="Name" required className="w-full px-4 py-3 bg-bg border border-soft text-text text-sm placeholder:text-foreground/50 focus:outline-none focus:border-terracotta transition-colors" />
                    <input type="email" name="email" placeholder="Email" required className="w-full px-4 py-3 bg-bg border border-soft text-text text-sm placeholder:text-foreground/50 focus:outline-none focus:border-terracotta transition-colors" />
                  </div>
                  <select name="subject" className="w-full px-4 py-3 bg-bg border border-soft text-text text-sm focus:outline-none focus:border-terracotta transition-colors">
                    <option>General</option><option>Reservation</option><option>Private Event</option><option>Jobs</option><option>Feedback</option>
                  </select>
                  <textarea name="message" rows={5} placeholder="Your message..." required className="w-full px-4 py-3 bg-bg border border-soft text-text text-sm placeholder:text-foreground/50 focus:outline-none focus:border-terracotta transition-colors resize-none" />
                  <button type="submit" className="bg-text text-bg text-[13px] tracking-wide px-8 py-3.5 hover:bg-terracotta transition-all duration-300 inline-flex items-center gap-2">
                    <i className="fas fa-paper-plane text-xs" /> Send
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="bg-text p-10 md:p-14 text-center max-w-2xl mx-auto">
            <span className="text-white/40 text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Reservations</span>
            <h2 className="font-serif text-3xl md:text-4xl text-white leading-[1.05] mt-3 mb-3">Book your table</h2>
            <p className="text-white/50 text-sm mb-6">Call to secure the best table with ocean views. Walk-ins welcome.</p>
            <a href="tel:+351282013499" className="bg-white text-text text-sm tracking-wide px-10 py-4 hover:bg-terracotta hover:text-white transition-all duration-300 inline-flex items-center gap-3">
              <i className="fas fa-phone-alt" /> +351 282 013 499
            </a>
          </div>
        </div>
      </section>

      <section className="pb-28 md:pb-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-lg mx-auto mb-12">
            <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Location</span>
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4">Come find us</h2>
            <p className="text-foreground text-sm mt-3">On the beachfront promenade of Praia da Luz.</p>
          </div>
          <div className="overflow-hidden">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3185.123456789!2d-8.7288!3d37.0837!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1f3d5e5e5e5e5f%3A0x5e5e5e5e5e5e5e5e!2sZaZu%20Beach%20Club!5e0!3m2!1sen!2spt!4v1" width="100%" height="400" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="ZaZu on Google Maps" />
          </div>
          <div className="text-center mt-6">
            <a href="https://maps.google.com/?q=Av.+dos+Pescadores+130+8600-130+Luz" target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-text text-[13px] tracking-wide border-b border-text/20 pb-0.5 hover:text-terracotta hover:border-terracotta transition-all">
              <i className="fas fa-directions" /> Get Directions →
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
