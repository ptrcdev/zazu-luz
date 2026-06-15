interface Props { title: string; subtitle: string; imgSrc: string; }
export default function PageBanner({ title, subtitle, imgSrc }: Props) {
  return (
    <section className="relative h-[45vh] min-h-[300px] flex items-end overflow-hidden">
      <img src={imgSrc} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A2E]/70 via-[#1A1A2E]/20 to-transparent" />
      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 pb-10 md:pb-14">
        <h1 className="font-serif text-5xl md:text-6xl text-white leading-tight mb-2">{title}</h1>
        <p className="text-white/60 text-lg max-w-xl font-sans font-light">{subtitle}</p>
      </div>
    </section>
  );
}
