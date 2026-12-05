import { Calendar, Check, MapPin, MessageCircle, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/contact';

export function PackageModal({ pkg, onClose, onBookPackage }) {
  const { pick, isTamil } = useLanguage();
  if (!pkg) return null;

  const title = pick(pkg.destination);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B192C]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#D4AF37]/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-[#F5F6F8]">
          <img src={pkg.image} alt={title} className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-full bg-[#0B192C]/80 text-white hover:bg-[#0B192C] cursor-pointer"
            aria-label={pick(uiText.buttons.close)}
          >
            <X className="w-5 h-5" />
          </button>
          <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-[#0B192C]/90 text-[#D4AF37] text-xs font-semibold">
            {pkg.days} {isTamil ? 'நாட்கள்' : 'Days'} / {pkg.nights}{' '}
            {isTamil ? 'இரவுகள்' : 'Nights'}
          </span>
        </div>

        <div className="p-6 space-y-5">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#B89323]">
              {pick(pkg.region)}
            </span>
            <h3 className="text-2xl font-bold text-[#0B192C] mt-1">{title}</h3>
          </div>

          <p className="text-sm sm:text-base text-[#172033] leading-relaxed">
            {pick(pkg.description)}
          </p>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0B192C] mb-3">
              {isTamil ? 'பயண சிறப்பம்சங்கள்' : 'Package Highlights'}
            </h4>
            <ul className="space-y-2">
              {pick(pkg.highlights).map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#172033]">
                  <span className="w-5 h-5 rounded-full bg-[#FBF6E6] text-[#B89323] flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-[#F5F6F8] border border-slate-200 flex items-center justify-between gap-4">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-[#526077]">
                {isTamil ? 'கட்டண விவரம்' : 'Package Pricing'}
              </p>
              <p className="text-sm font-bold text-[#0B192C]">{pick(pkg.startingPrice)}</p>
            </div>
            <span className="text-xs text-[#526077]">
              {isTamil ? 'வாகனம் மற்றும் நாட்களுக்கு ஏற்ப மாறுபடும்' : 'Tailored to vehicle & dates'}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <a
              href={buildWhatsAppUrl(
                `Hello Shree Sai Tourism, I would like to enquire about the ${pkg.destination.en} (${pkg.days} Days / ${pkg.nights} Nights) tour package.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#128C7E] hover:bg-[#0e7468] text-white text-sm font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{pick(uiText.buttons.whatsappNow)}</span>
            </a>
            {onBookPackage && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookPackage(pkg.destination.en);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-sm font-semibold cursor-pointer"
              >
                <span>{pick(uiText.buttons.enquireNow)}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PackageCard({ pkg, onViewDetails, onEnquire }) {
  const { pick, isTamil } = useLanguage();
  const title = pick(pkg.destination);

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden luxury-shadow hover:border-[#D4AF37]/70 transition-all duration-300 flex flex-col">
      <div
        className="relative aspect-[16/10] bg-[#F5F6F8] overflow-hidden cursor-pointer"
        onClick={() => onViewDetails(pkg)}
      >
        <img
          src={pkg.image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B192C]/88 backdrop-blur-xs text-[#D4AF37] text-xs font-semibold">
          <Calendar className="w-3.5 h-3.5" />
          {pkg.days} {isTamil ? 'நாட்கள்' : 'Days'} / {pkg.nights}{' '}
          {isTamil ? 'இரவுகள்' : 'Nights'}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#B89323]">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span>{pick(pkg.region)}</span>
          </div>
          <h3 className="text-lg font-bold text-[#0B192C] leading-snug">{title}</h3>
          <p className="text-sm text-[#526077] leading-relaxed line-clamp-2">
            {pick(pkg.description)}
          </p>
          <ul className="space-y-1 pt-1">
            {pick(pkg.highlights)
              .slice(0, 2)
              .map((h, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-[#172033]">
                  <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span className="line-clamp-1">{h}</span>
                </li>
              ))}
          </ul>
        </div>

        <div className="space-y-3 pt-3 border-t border-slate-100">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#526077]">{isTamil ? 'தொகுப்பு கட்டணம்:' : 'Pricing:'}</span>
            <span className="font-semibold text-[#0B192C]">{pick(pkg.startingPrice)}</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => onViewDetails(pkg)}
              className="px-3 py-2.5 rounded-xl border border-slate-300 hover:border-[#0B192C] text-[#0B192C] text-xs font-semibold transition-colors cursor-pointer"
            >
              {pick(uiText.buttons.viewDetails)}
            </button>
            {onEnquire ? (
              <button
                type="button"
                onClick={() => onEnquire(pkg.destination.en)}
                className="px-3 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-xs font-semibold transition-colors cursor-pointer"
              >
                {pick(uiText.buttons.enquireNow)}
              </button>
            ) : (
              <a
                href={buildWhatsAppUrl(
                  `Hello Shree Sai Tourism, I am interested in the ${pkg.destination.en} (${pkg.days}D/${pkg.nights}N) tour package.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-3 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-xs font-semibold transition-colors"
              >
                {pick(uiText.buttons.enquireNow)}
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
