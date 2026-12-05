export default function SectionHeader({ eyebrow, title, subtitle, align = 'center', light = false }) {
  const alignment = align === 'left' ? 'text-left items-start' : 'text-center items-center mx-auto';
  const titleColor = light ? 'text-white' : 'text-[#0B192C]';
  const subColor = light ? 'text-slate-300' : 'text-[#526077]';

  return (
    <div className={`flex flex-col max-w-3xl mb-10 sm:mb-12 ${alignment}`}>
      {eyebrow && (
        <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#B89323] mb-2">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
          {eyebrow}
        </span>
      )}
      <h2 className={`text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug ${titleColor}`}>
        {title}
      </h2>
      <div className={`gold-divider mt-4 ${align === 'left' ? '' : 'mx-auto'}`} />
      {subtitle && (
        <p className={`mt-4 text-sm sm:text-base leading-relaxed ${subColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
