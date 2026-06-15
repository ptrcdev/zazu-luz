import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import GalleryGrid from "@/components/GalleryGrid";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photo gallery of ZaZu Beach Club — restaurant, rooftop bar, food, ocean views.",
  openGraph: { title: "Gallery · ZaZu Beach Club", description: "Browse our gallery of the restaurant, rooftop, food, and views.", url: "https://www.zazubeachcafe.com/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageBanner title="Gallery" subtitle="A glimpse into the ZaZu world" imgSrc="https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed/1716455363289-X3GA7UER4LC6Y8S98NEK/IMG_8245.jpg?format=1500w" />
      <section className="py-28 md:py-36">
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-foreground text-[12px] tracking-[0.2em] uppercase font-sans font-medium">Photos</span>
            <h2 className="font-serif text-4xl md:text-5xl text-text leading-[1.05] mt-4">The ZaZu vibe</h2>
            <p className="text-foreground text-sm mt-3">From the kitchen to the rooftop.</p>
          </div>
          <ScrollReveal><GalleryGrid /></ScrollReveal>
        </div>
      </section>
      <section className="pb-28 md:pb-36">
        <div className="max-w-xl mx-auto px-8 text-center">
          <ScrollReveal>
            <h2 className="font-serif text-3xl md:text-4xl text-text leading-[1.05] mb-4">Ready for ZaZu?</h2>
            <p className="text-foreground text-sm mb-6">Book a table and make your own memories.</p>
            <a href="tel:+351282013499" className="bg-text text-bg text-[13px] tracking-wide px-8 py-4 hover:bg-terracotta transition-all duration-300 inline-flex items-center gap-2">
              <i className="fas fa-phone" />
              +351 282 013 499
            </a>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
