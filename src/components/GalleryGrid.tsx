"use client";

import { useState, useCallback } from "react";

const base = "https://images.squarespace-cdn.com/content/v1/5dfe533ea217b83c463311ed";

const items = [
  { src: `${base}/1716558056131-1CYPK0JWO1JO0ZQ74L47/Dourada.jpg?format=750w`, alt: "Dourada", cat: "food" },
  { src: `${base}/1716558055689-PLFIBTJTE2RWX38SQI0J/Mussels.jpg?format=750w`, alt: "Mussels", cat: "food" },
  { src: `${base}/1716558062716-OUNN6WPFDKAJET6ODUTM/Prawn+Croq.jpg?format=750w`, alt: "Prawn Croquettes", cat: "food" },
  { src: `${base}/1716558070920-Y7X8XCLT6JUG3CYTLNBS/Sushi.jpg?format=750w`, alt: "Sushi", cat: "food" },
  { src: `${base}/1716558074798-CPRDEZN17GP75O6SPDUZ/Tuna+Tart+1.jpg?format=750w`, alt: "Tuna Tart", cat: "food" },
  { src: `${base}/1716558647174-RAKDZ5KKBVPA0MRDLDFW/Zazu+Asian.jpg?format=750w`, alt: "Asian special", cat: "food" },
  { src: `${base}/1699397979045-SLHMXW5WD9NFAT7MANJH/zazubinnen.jpg?format=750w`, alt: "Interior", cat: "space" },
  { src: `${base}/1762698377274-BQQXDF5O48P425PHQ8YG/IMG_7629.jpg?format=750w`, alt: "Dining area", cat: "space" },
  { src: `${base}/1716456038358-YKZCFKDH9QGVF1AT60XM/Roof1.jpg?format=750w`, alt: "Rooftop", cat: "rooftop" },
  { src: `${base}/1716456043167-SWL1Q9CEYO8MBVSY6SUS/Roof3.jpg?format=750w`, alt: "Rooftop lounge", cat: "rooftop" },
  { src: `${base}/1716456048565-ASDQHPKAD8QIBOAOZMO7/Roof5.jpg?format=750w`, alt: "Rooftop bar", cat: "rooftop" },
  { src: `${base}/1699397878593-5JKX0LA4G99AUWH6QMNF/view.jpg?format=750w`, alt: "Praia da Luz", cat: "views" },
  { src: `${base}/1716557978111-JWECBDB8TJNJBLVS16W8/Rooftop.JPG?format=750w`, alt: "ZaZu exterior", cat: "views" },
  { src: `${base}/1716456043773-TPD33A3QLUJE1XOULXRJ/Roof4.jpg?format=750w`, alt: "Ocean view", cat: "views" },
  { src: `${base}/1762698381628-BG6R52CM35FCMIFXIYNW/IMG_7487.jpg?format=750w`, alt: "ZaZu atmosphere", cat: "space" },
];

const filters = [
  { id: "all", label: "All" },
  { id: "food", label: "Food" },
  { id: "space", label: "Space" },
  { id: "rooftop", label: "Rooftop" },
  { id: "views", label: "Views" },
];

export default function GalleryGrid() {
  const [filter, setFilter] = useState("all");
  const [lb, setLb] = useState(false);
  const [lbIdx, setLbIdx] = useState(0);

  const visible = filter === "all" ? items : items.filter((i) => i.cat === filter);

  const open = useCallback((idx: number) => { setLbIdx(idx); setLb(true); document.body.style.overflow = "hidden"; }, []);
  const close = useCallback(() => { setLb(false); document.body.style.overflow = ""; }, []);

  return (
    <>
      <div className="flex flex-wrap justify-center gap-1 mb-10">
        {filters.map((f) => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            className={`px-5 py-2.5 text-[13px] tracking-wide transition-all duration-300 ${filter === f.id ? "bg-text text-bg" : "text-foreground hover:text-text"}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      <div className="columns-2 md:columns-3 lg:columns-4 gap-3 md:gap-4 space-y-3 md:space-y-4">
        {visible.map((item, i) => (
          <div key={`${item.src}-${i}`} className="gallery-item break-inside-avoid" onClick={() => open(i)}>
            <img src={item.src} alt={item.alt} loading="lazy" className="w-full" />
            <div className="gallery-item-overlay"><span className="font-serif text-white text-lg">+</span></div>
          </div>
        ))}
      </div>

      {lb && (
        <div className="lightbox open" onClick={(e) => { if (e.target === e.currentTarget) close(); }}>
          <button onClick={close} className="absolute top-6 right-6 w-11 h-11 bg-white/5 text-white text-lg flex items-center justify-center cursor-pointer hover:bg-white/15 transition-all z-10 border-0"><i className="fas fa-times" /></button>
          <button onClick={(e) => { e.stopPropagation(); setLbIdx((p) => (p - 1 + visible.length) % visible.length); }} className="absolute left-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/5 text-white flex items-center justify-center cursor-pointer hover:bg-white/15 transition-all z-10 border-0"><i className="fas fa-chevron-left text-sm" /></button>
          <img src={visible[lbIdx].src} alt={visible[lbIdx].alt} />
          <button onClick={(e) => { e.stopPropagation(); setLbIdx((p) => (p + 1) % visible.length); }} className="absolute right-6 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/5 text-white flex items-center justify-center cursor-pointer hover:bg-white/15 transition-all z-10 border-0"><i className="fas fa-chevron-right text-sm" /></button>
        </div>
      )}
    </>
  );
}
