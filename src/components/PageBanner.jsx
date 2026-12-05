export default function PageBanner({ eyebrow, title, subtitle }) {
  return (
    <section className="relative bg-[#0B192C] text-white py-14 sm:py-20 overflow-hidden border-b border-[#D4AF37]/30">
      <div
        className="absolute inset-0 opacity-20 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero/tamilnadu-hero.jpg')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C] via-[#0B192C]/92 to-[#0B192C]/75" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
        {eyebrow && (
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
            {eyebrow}
          </span>
        )}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
          {title}
        </h1>
        {subtitle && (
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
}
