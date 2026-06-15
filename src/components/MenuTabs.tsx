"use client";

import { useState } from "react";
import { Dialog } from "@base-ui/react/dialog";

const base = "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed";

const data: Record<string, { name: string; desc: string; price: string; badge?: string; image?: string }[]> = {
  Starters: [
    { name: "Ceviche", desc: "Fresh fish, citrus, avocado, red onion, coriander", price: "€14", badge: "Signature", image: `${base}/1716558074798-CPRDEZN17GP75O6SPDUZ/Tuna+Tart+1.jpg?format=1000w` },
    { name: "Spring Roll with Shrimp", desc: "Crispy rolls, shrimp, vegetables, sweet chili", price: "€11" },
    { name: "Tuna Tartare", desc: "Fresh tuna, avocado, soy, sesame, crispy wonton", price: "€15", image: `${base}/1716558074798-CPRDEZN17GP75O6SPDUZ/Tuna+Tart+1.jpg?format=1000w` },
    { name: "Spicy Tuna Sushi Roll", desc: "Spicy tuna, cucumber, avocado, sesame", price: "€13", badge: "Popular", image: `${base}/1716558070920-Y7X8XCLT6JUG3CYTLNBS/Sushi.jpg?format=1000w` },
    { name: "Garlic Prawns", desc: "Sautéed prawns, garlic, chili, white wine", price: "€14", image: `${base}/1716558062716-OUNN6WPFDKAJET6ODUTM/Prawn+Croq.jpg?format=1000w` },
    { name: "Bruschetta", desc: "Tomato, basil, garlic, olive oil, sourdough", price: "€9" },
    { name: "Mixed Olives & Bread", desc: "Portuguese olives, warm bread, olive oil", price: "€6" },
    { name: "Tomato Soup", desc: "Roasted tomato soup, basil oil", price: "€8" },
  ],
  Mains: [
    { name: "Octopus", desc: "Grilled octopus, sweet potato purée, roasted peppers, olive tapenade", price: "€22", badge: "Signature" },
    { name: "Rib Eye Steak", desc: "300g rib eye, truffle fries, seasonal veg, peppercorn sauce", price: "€26" },
    { name: "Fillet Steak", desc: "200g fillet, gratin potatoes, asparagus, red wine jus", price: "€28" },
    { name: "Sea Bass Fillet", desc: "Pan-seared sea bass, lemon butter, sautéed spinach", price: "€20", image: `${base}/1716558056131-1CYPK0JWO1JO0ZQ74L47/Dourada.jpg?format=1000w` },
    { name: "Risotto of the Day", desc: "Ask your server for today's creation", price: "€17" },
    { name: "Grilled Chicken", desc: "Marinated chicken, roasted vegetables, herb jus", price: "€17" },
    { name: "Beef Burger", desc: "Premium patty, cheddar, lettuce, onion, fries", price: "€16" },
    { name: "Mixed Salad", desc: "Seasonal greens, avocado, cherry tomato, balsamic", price: "€12" },
  ],
  "Asian Specialties": [
    { name: "Pad Thai with Chicken", desc: "Rice noodles, chicken, peanut, bean sprouts, lime", price: "€16", badge: "Popular", image: `${base}/1716558647174-RAKDZ5KKBVPA0MRDLDFW/Zazu+Asian.jpg?format=1000w` },
    { name: "Pad Thai with Prawns", desc: "Rice noodles, prawns, peanut, bean sprouts, lime", price: "€18", image: `${base}/1716558647174-RAKDZ5KKBVPA0MRDLDFW/Zazu+Asian.jpg?format=1000w` },
    { name: "Asian Tasting Menu", desc: "Chef's selection of starters, mains, dessert", price: "€36", badge: "Signature", image: `${base}/1716558647174-RAKDZ5KKBVPA0MRDLDFW/Zazu+Asian.jpg?format=1000w` },
    { name: "Combinado Tailandês", desc: "Thai platter: spring rolls, satay, dumplings", price: "€18" },
    { name: "Beef Massaman Curry", desc: "Slow-cooked beef, Massaman curry, jasmine rice", price: "€20" },
    { name: "Green Curry with Prawns", desc: "Thai green curry, coconut milk, jasmine rice", price: "€19" },
    { name: "Sushi Platter", desc: "Nigiri, maki, sashimi — chef's selection", price: "€24", image: `${base}/1716558070920-Y7X8XCLT6JUG3CYTLNBS/Sushi.jpg?format=1000w` },
    { name: "Edamame", desc: "Steamed edamame, sea salt, chili", price: "€7" },
  ],
  Desserts: [
    { name: "Chocolate Bomb", desc: "Rich chocolate dome, molten centre, vanilla ice cream", price: "€10", badge: "Famous" },
    { name: "Decomposed Tiramisu", desc: "Our deconstructed spin on the Italian classic", price: "€9" },
    { name: "Zazutiramisu", desc: "House tiramisu with a secret twist", price: "€9" },
    { name: "White Chocolate Cheesecake", desc: "Creamy cheesecake, berry compote", price: "€10" },
    { name: "Ice Cream", desc: "Vanilla, chocolate, strawberry, or mango", price: "€7" },
    { name: "Seasonal Fruit Plate", desc: "Fresh Portuguese fruits", price: "€8" },
  ],
  Cocktails: [
    { name: "ZaZu Sunset", desc: "Vodka, passion fruit, lime, prosecco, edible flower", price: "€13", badge: "Signature", image: `${base}/1716558069478-HEOD7W90Q7Q4EFTJ8WFV/Tropical+Delight.jpg?format=1000w` },
    { name: "Mojito", desc: "White rum, mint, lime, sugar, soda", price: "€11" },
    { name: "Aperol Spritz", desc: "Aperol, prosecco, soda, orange", price: "€10" },
    { name: "Espresso Martini", desc: "Vodka, Kahlúa, fresh espresso", price: "€12" },
    { name: "Margarita", desc: "Tequila, triple sec, fresh lime, salt", price: "€11" },
    { name: "Pina Colada", desc: "White rum, coconut, pineapple", price: "€11" },
    { name: "Negroni", desc: "Gin, Campari, sweet vermouth, orange", price: "€12" },
    { name: "Passion Fruit Caipirinha", desc: "Cachaça, passion fruit, lime, crushed ice", price: "€11" },
  ],
  "Wines & Drinks": [
    { name: "White Wine", desc: "Portuguese & international — glass / bottle", price: "€6 / €22" },
    { name: "Red Wine", desc: "Portuguese & international — glass / bottle", price: "€7 / €24" },
    { name: "Rosé Wine", desc: "Refreshing Portuguese rosé", price: "€6 / €20" },
    { name: "Prosecco / Sparkling", desc: "Italian prosecco or Portuguese sparkling", price: "€8 / €28" },
    { name: "Portuguese Beer", desc: "Sagres or Super Bock", price: "€4" },
    { name: "Craft Beer", desc: "Local Algarve craft selection", price: "€6" },
    { name: "Soft Drinks", desc: "Cola, Sprite, tonic, orange, sparkling", price: "€3" },
    { name: "Fresh Orange Juice", desc: "Freshly squeezed Portuguese oranges", price: "€4" },
  ],
};

const tabs = Object.keys(data);

export default function MenuTabs() {
  const [active, setActive] = useState(tabs[0]);
  const [photo, setPhoto] = useState<{ src: string; name: string } | null>(null);

  return (
    <div>
      <Dialog.Root open={!!photo} onOpenChange={(open) => { if (!open) setPhoto(null); }}>
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-[#1A1A2E] data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
          <Dialog.Popup className="fixed inset-0 z-50 flex items-center justify-center data-open:animate-in data-open:fade-in-0 data-open:zoom-in-70 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-100">
            {photo && (
              <div className="relative w-[90%] h-[90%]">
                <img src={photo.src} alt={photo.name} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <Dialog.Close className="absolute top-5 right-5 w-12 h-12 bg-white/20 backdrop-blur-md text-white flex items-center justify-center cursor-pointer hover:bg-white/40 transition-all border-0 rounded-full" aria-label="Close">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                </Dialog.Close>
                <div className="absolute bottom-10 left-0 right-0 text-center px-6 pointer-events-none">
                  <p className="font-serif text-white text-5xl drop-shadow-lg">{photo.name}</p>
                </div>
              </div>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>

      <div className="flex flex-wrap justify-center gap-1 mb-12">
        {tabs.map((t) => (
          <button key={t} onClick={() => setActive(t)}
            className={`px-5 py-2.5 text-[13px] tracking-wide transition-all duration-300 cursor-pointer ${active === t ? "bg-text text-bg" : "text-terracotta/70 hover:text-text"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {tabs.map((t) => (
        <div key={t} className={`menu-items ${active === t ? "active" : ""}`}>
          {data[t].map((item, i) => (
            <div key={i}
              className={`flex justify-between items-start py-4 border-b border-soft/50 gap-4 group ${item.image ? "cursor-pointer" : ""}`}
              onClick={() => { if (item.image) setPhoto({ src: item.image, name: item.name }); }}
            >
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h4 className={`font-serif text-xl ${item.image ? "text-text hover:text-terracotta" : "text-text"} transition-colors inline-flex items-center gap-1.5`}>
                    {item.name}
                    {item.image ? (
                      <span className="text-[11px] text-foreground/50 group-hover:text-terracotta/70 transition-colors inline-flex items-center gap-0.5">
                        <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" className="text-terracotta/70"/><circle cx="12" cy="13" r="4" className="text-terracotta/70"/></svg>
                        <span className="text-[6px] tracking-wider uppercase font-sans text-terracotta/70">photo</span>
                      </span>
                    ) : null}
                  </h4>
                  {item.badge && <span className="text-[10px] font-medium text-terracotta border border-terracotta/30 px-2 py-0.5">{item.badge}</span>}
                </div>
                <p className="text-foreground text-sm mt-0.5 leading-relaxed">{item.desc}</p>
              </div>
              <span className="font-serif text-lg text-terracotta whitespace-nowrap mt-1">{item.price}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
