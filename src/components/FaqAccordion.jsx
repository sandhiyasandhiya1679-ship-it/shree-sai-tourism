import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function FaqAccordion({ items }) {
  const [openId, setOpenId] = useState(items[0]?.id || null);
  const { pick } = useLanguage();

  return (
    <div className="space-y-3 max-w-4xl mx-auto">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`rounded-2xl border transition-colors ${
              isOpen
                ? 'bg-white border-[#D4AF37]/60 shadow-md'
                : 'bg-white border-slate-200 hover:border-slate-300'
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
            >
              <span className="text-sm sm:text-base font-semibold text-[#0B192C]">
                {pick(item.question)}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#B89323] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-[#526077] leading-relaxed border-t border-slate-100 mt-0 pt-3">
                {pick(item.answer)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
