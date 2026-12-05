import { useLanguage } from '../context/LanguageContext';
import { faqItems } from '../data/reviewsOffersFaq';
import { uiText } from '../data/translations';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import SectionHeader from '../components/SectionHeader';
import ReviewsSectionContent from '../components/ReviewsGrid';
import FaqAccordion from '../components/FaqAccordion';

export default function ReviewsPage() {
  const { pick, isTamil } = useLanguage();

  return (
    <>
      <SeoHead
        title="Customer Reviews & FAQ | Shree Sai Tourism – Thiruvarur"
        description="Shree Sai Tourism holds a 4.9 out of 5 Google rating across 313 Google Reviews. Read genuine customer feedback and frequently asked questions."
      />

      <PageBanner
        eyebrow={pick(uiText.sections.reviewsEyebrow)}
        title={pick(uiText.sections.reviewsTitle)}
        subtitle={
          isTamil
            ? '313 கூகுள் மதிப்புரைகளில் 4.9 / 5 நட்சத்திர மதிப்பீடு பெற்ற நம்பகமான சேவை.'
            : 'Rated 4.9 out of 5 across 313 Google Reviews in Thiruvarur, Tamil Nadu.'
        }
      />

      <section className="py-16 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <ReviewsSectionContent />

          <div>
            <SectionHeader
              eyebrow={pick(uiText.sections.faqEyebrow)}
              title={pick(uiText.sections.faqTitle)}
            />
            <FaqAccordion items={faqItems} />
          </div>
        </div>
      </section>
    </>
  );
}
