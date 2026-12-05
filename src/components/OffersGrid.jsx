import { CalendarClock, MessageCircle, Tag } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/contact';

export default function OffersGrid({ offers, onEnquireOffer }) {
  const { pick } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {offers.map((offer) => (
        <article
          key={offer.id}
          className="bg-white rounded-2xl border border-slate-200 overflow-hidden luxury-shadow hover:border-[#D4AF37]/70 transition-all flex flex-col"
        >
          <div className="relative aspect-[16/9] bg-[#0B192C] overflow-hidden">
            <img
              src={offer.image}
              alt={pick(offer.title)}
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C]/80 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37] text-[#0B192C] text-xs font-bold">
              <Tag className="w-3.5 h-3.5" />
              {pick(offer.badge)}
            </span>
          </div>

          <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
            <div className="space-y-2.5">
              <h3 className="text-lg font-bold text-[#0B192C] leading-snug">
                {pick(offer.title)}
              </h3>
              <p className="text-sm text-[#526077] leading-relaxed">
                {pick(offer.description)}
              </p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100">
              <p className="inline-flex items-center gap-2 text-xs font-medium text-[#8a6d14]">
                <CalendarClock className="w-4 h-4 shrink-0" />
                <span>{pick(offer.validity)}</span>
              </p>

              <div className="flex gap-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello Shree Sai Tourism, I would like to enquire about: ${offer.title.en}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#25D366]" />
                  <span>{pick(uiText.buttons.enquireNow)}</span>
                </a>
                {onEnquireOffer && (
                  <button
                    type="button"
                    onClick={() => onEnquireOffer(offer.title.en)}
                    className="px-4 py-2.5 rounded-xl border border-slate-300 hover:border-[#0B192C] text-[#0B192C] text-xs font-semibold cursor-pointer"
                  >
                    {pick(uiText.buttons.bookTrip)}
                  </button>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
