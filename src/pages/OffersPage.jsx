import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/DataContext';
import { uiText } from '../data/translations';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import OffersGrid from '../components/OffersGrid';
import SectionHeader from '../components/SectionHeader';
import TripEnquiryForm from '../components/TripEnquiryForm';

export default function OffersPage() {
  const { pick, isTamil } = useLanguage();
  const { offers } = useSiteData();
  const [offerTopic, setOfferTopic] = useState('');

  const handleEnquire = (title) => {
    setOfferTopic(title);
    const el = document.getElementById('offer-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Special Offers & Custom Group Plans | Shree Sai Tourism"
        description="Explore customizable family tour plans, pilgrimage packages, group bus rentals, and airport transfer offers from Shree Sai Tourism in Thiruvarur."
      />

      <PageBanner
        eyebrow={pick(uiText.sections.offersEyebrow)}
        title={pick(uiText.sections.offersTitle)}
        subtitle={
          isTamil
            ? 'குடும்பம், ஆன்மீகம் மற்றும் குழுப் பயணங்களுக்கான தனிப்பயன் சலுகைகள் குறித்து நேரடியாக விசாரிக்கவும்.'
            : 'Customizable travel plans and seasonal offers—contact our Thiruvarur office for current pricing and availability.'
        }
      />

      <section className="py-16 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <OffersGrid offers={offers} onEnquireOffer={handleEnquire} />

          <div id="offer-enquiry">
            <SectionHeader
              eyebrow={pick(uiText.sections.enquiryEyebrow)}
              title={
                isTamil
                  ? 'சிறப்பு சலுகை விவரங்களைப் பெற விசாரிக்கவும்'
                  : 'Enquire About Current Travel Offers'
              }
            />
            <div className="max-w-3xl mx-auto">
              <TripEnquiryForm preselectedDestination={offerTopic} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
