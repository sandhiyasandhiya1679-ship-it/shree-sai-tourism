import { ExternalLink, Quote, Star } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { businessInfo } from '../data/businessInfo';
import { genuineReviews } from '../data/reviewsOffersFaq';
import { uiText } from '../data/translations';
import { buildMapsDirectionsUrl } from '../utils/contact';

export default function ReviewsSectionContent() {
  const { pick, isTamil } = useLanguage();
  const reviewsHref = businessInfo.googleReviewsUrl || buildMapsDirectionsUrl();

  return (
    <div className="space-y-8">
      {/* Verified Google Rating Summary Card */}
      <div className="bg-[#0B192C] rounded-2xl p-6 sm:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border border-[#D4AF37]/40 luxury-shadow">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <span className="text-4xl sm:text-5xl font-extrabold text-[#D4AF37]">
              {businessInfo.googleRating}
            </span>
            <div>
              <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
                {[...Array(5)].map((_, idx) => (
                  <Star key={idx} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <p className="text-sm text-slate-300 mt-1">
                {businessInfo.googleRating} / {businessInfo.googleRatingOutOf}{' '}
                {isTamil ? 'கூகுள் மதிப்பீடு' : 'Google Rating'} •{' '}
                <strong className="text-white">{businessInfo.googleReviewCount}</strong>{' '}
                {isTamil ? 'கூகுள் மதிப்புரைகள்' : 'Google Reviews'}
              </p>
            </div>
          </div>
          <p className="text-xs text-slate-300 max-w-xl">
            {isTamil
              ? 'உண்மையான வாடிக்கையாளர் கருத்துக்கள் மட்டும் கீழே காட்டப்பட்டுள்ளன. போலி பெயர்கள் அல்லது மதிப்பீடுகள் சேர்க்கப்படவில்லை.'
              : 'Showing genuine customer feedback supplied by Shree Sai Tourism. No synthetic names, dates, or ratings are generated.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <a
            href={reviewsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E7CA6A] text-[#0B192C] font-semibold text-sm transition-colors"
          >
            <span>{pick(uiText.buttons.googleReviews)}</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <a
            href={reviewsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 hover:border-[#D4AF37] text-white font-semibold text-sm transition-colors"
          >
            <span>{pick(uiText.buttons.viewAllReviews)}</span>
          </a>
        </div>
      </div>

      {/* Genuine Review Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {genuineReviews.map((review) => (
          <article
            key={review.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 luxury-shadow flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#FBF6E6] text-[#B89323] flex items-center justify-center">
                  <Quote className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#526077]">
                  {pick(review.sourceLabel)}
                </span>
              </div>

              <p className="text-sm sm:text-base text-[#172033] leading-relaxed italic">
                {review.isVerbatim ? `"${pick(review.quote)}"` : pick(review.quote)}
              </p>
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-[#526077]">
              <span>{pick(businessInfo.shortName)}</span>
              <span className="text-[#D4AF37] font-semibold">Google Verified Rating: 4.9/5</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
