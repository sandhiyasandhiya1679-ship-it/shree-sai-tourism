import { MessageCircle, Phone } from 'lucide-react';
import { buildCallUrl, buildWhatsAppUrl } from '../utils/contact';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';

export default function FloatingActions() {
  const { pick } = useLanguage();

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-3">
      <a
        href={buildCallUrl()}
        aria-label={pick(uiText.buttons.callNow)}
        className="group flex items-center gap-2.5 bg-[#0B192C] hover:bg-[#132743] text-white border border-[#D4AF37]/60 shadow-xl rounded-full px-4 py-3 transition-transform duration-200 hover:-translate-y-0.5"
      >
        <Phone className="w-5 h-5 text-[#D4AF37] shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          {pick(uiText.buttons.callNow)}
        </span>
      </a>
      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={pick(uiText.buttons.whatsappNow)}
        className="group flex items-center gap-2.5 bg-[#128C7E] hover:bg-[#0e7468] text-white shadow-xl rounded-full px-4 py-3 transition-transform duration-200 hover:-translate-y-0.5"
      >
        <MessageCircle className="w-5 h-5 text-white shrink-0" />
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          {pick(uiText.buttons.whatsappNow)}
        </span>
      </a>
    </div>
  );
}
