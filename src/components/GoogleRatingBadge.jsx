import { Star } from 'lucide-react';
import { businessInfo } from '../data/businessInfo';
import { useLanguage } from '../context/LanguageContext';

export default function GoogleRatingBadge({ variant = 'light' }) {
  const { isTamil } = useLanguage();
  const isDark = variant === 'dark';

  return (
    <div
      className={`inline-flex flex-wrap items-center gap-2.5 px-4 py-2 rounded-full border text-xs sm:text-sm font-medium ${
        isDark
          ? 'bg-white/10 backdrop-blur-md border-[#D4AF37]/50 text-white'
          : 'bg-[#FBF6E6] border-[#D4AF37]/40 text-[#0B192C]'
      }`}
    >
      <span className="font-bold text-base">{businessInfo.googleRating}</span>
      <span className="flex items-center gap-0.5 text-[#D4AF37]" aria-label="4.9 out of 5 stars">
        {[...Array(5)].map((_, idx) => (
          <Star key={idx} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
        ))}
      </span>
      <span className={isDark ? 'text-slate-300' : 'text-slate-400'}>|</span>
      <span>
        {businessInfo.googleReviewCount}{' '}
        {isTamil ? 'கூகுள் மதிப்புரைகள்' : 'Google Reviews'}
      </span>
    </div>
  );
}
