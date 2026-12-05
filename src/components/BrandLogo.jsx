export default function BrandLogo({ light = false, size = 'md' }) {
  const iconSize = size === 'sm' ? 'h-9 w-9' : 'h-11 w-11';
  const titleColor = light ? 'text-white' : 'text-[#0B192C]';
  const subColor = light ? 'text-[#D4AF37]' : 'text-[#B89323]';

  return (
    <div className="flex items-center gap-3 select-none">
      <div
        className={`${iconSize} shrink-0 rounded-xl bg-[#0B192C] border border-[#D4AF37]/70 flex items-center justify-center shadow-sm relative overflow-hidden`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
          <circle cx="20" cy="20" r="16" stroke="#D4AF37" strokeWidth="1.5" strokeDasharray="3 2" />
          <path
            d="M11 23C14 17 20 14 29 14C25 18 22 22 18 27C15 27 13 25 11 23Z"
            fill="#D4AF37"
          />
          <circle cx="25" cy="14" r="2.2" fill="#FFFFFF" />
        </svg>
      </div>
      <div className="leading-tight">
        <span className={`block font-bold tracking-wide text-sm sm:text-base ${titleColor}`}>
          SHREE SAI TOURISM
        </span>
        <span className={`block text-[10px] sm:text-[11px] font-medium tracking-wider uppercase ${subColor}`}>
          Thiruvarur • Tamil Nadu
        </span>
      </div>
    </div>
  );
}
