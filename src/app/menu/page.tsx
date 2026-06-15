import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import MenuTabs from "@/components/MenuTabs";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Menu",
  description: "ZaZu Beach Club menu — Mediterranean & Asian dishes, sushi, steaks, cocktails, and the famous Chocolate Bomb.",
  openGraph: { title: "Menu · ZaZu Beach Club", description: "Mediterranean & Asian menu. Fresh seafood, sushi, steaks, cocktails.", url: "https://www.zazubeachcafe.com/menu" },
};

export default function MenuPage() {
  return (
    <>
      <PageBanner title="Menu" subtitle="Mediterranean & Asian, made from scratch" imgSrc="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716455358529-VQKDTFE6DANGAD8CRKH5/IMG_1416.jpg?format=1500w" />
      <section className="py-24 md:py-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-terracotta/70 text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Carefully curated</span>
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4">Our selection</h2>
            <p className="text-foreground text-sm mt-3">Everything homemade. Gluten-free options available — just ask.</p>
          </div>
          <div className="max-w-6xl mx-20">
            <ScrollReveal><MenuTabs /></ScrollReveal>
          </div>
        </div>
      </section>
      <section className="py-20 md:py-24 border-t border-soft">
        <div className="max-w-xl mx-auto px-8 text-center">
          <ScrollReveal>
            <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Dietary</span>
            <h2 className="font-serif text-3xl md:text-4xl text-text leading-[1.05] mt-3 mb-4">We cater to everyone</h2>
            <p className="text-foreground text-sm leading-relaxed mb-6">Our team is experienced with allergens. Gluten-free, vegetarian, and vegan options available.</p>
            <a href="/contact" className="inline-flex items-center gap-2 text-text text-[13px] tracking-wide border-b border-text/20 pb-0.5 hover:text-terracotta hover:border-terracotta transition-all">Ask about dietary options →</a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
