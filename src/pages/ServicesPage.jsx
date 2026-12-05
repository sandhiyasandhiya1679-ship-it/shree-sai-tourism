import { useLanguage } from '../context/LanguageContext';
import { serviceCategories } from '../data/services';
import { uiText } from '../data/translations';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';

export default function ServicesPage() {
  const { pick, isTamil } = useLanguage();

  return (
    <>
      <SeoHead
        title="Our Services | Shree Sai Tourism – Thiruvarur"
        description="Explore 21 travel and vehicle rental services at Shree Sai Tourism: Luxury Cars, Airport Taxis, SUVs, Van Rentals, Bus Tours, Educational Tours, Hotel & Air Ticket Booking."
      />

      <PageBanner
        eyebrow={pick(uiText.sections.servicesEyebrow)}
        title={pick(uiText.sections.servicesTitle)}
        subtitle={
          isTamil
            ? 'தனிநபர் பயணங்கள், குடும்ப சுற்றுலாக்கள், குழு பேருந்துப் பயணங்கள் மற்றும் முன்பதிவு உதவிகள் ஒரே இடத்தில்.'
            : 'All 21 travel, vehicle rental, tour coordination, and reservation services organized clearly for easy enquiry.'
        }
      />

      <section className="py-16 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {serviceCategories.map((category) => (
            <div key={category.id}>
              <SectionHeader
                align="left"
                title={pick(category.title)}
                subtitle={pick(category.description)}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
