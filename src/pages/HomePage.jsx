import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CarFront,
  CheckCircle2,
  Compass,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/DataContext';
import { businessInfo } from '../data/businessInfo';
import { serviceCategories } from '../data/services';
import { faqItems } from '../data/reviewsOffersFaq';
import { uiText } from '../data/translations';
import { buildCallUrl, buildMapsDirectionsUrl, buildMapsEmbedUrl, buildWhatsAppUrl } from '../utils/contact';
import SeoHead from '../components/SeoHead';
import GoogleRatingBadge from '../components/GoogleRatingBadge';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import PackageCard, { PackageModal } from '../components/PackageCard';
import VehicleCard, { VehicleModal } from '../components/VehicleCard';
import { PhotoGalleryBlock } from '../components/GalleryComponents';
import ReviewsSectionContent from '../components/ReviewsGrid';
import OffersGrid from '../components/OffersGrid';
import FaqAccordion from '../components/FaqAccordion';
import TripEnquiryForm from '../components/TripEnquiryForm';

export default function HomePage() {
  const { pick, isTamil } = useLanguage();
  const { vehicles, packages, galleryPhotos, offers } = useSiteData();

  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [prefillVehicle, setPrefillVehicle] = useState('');
  const [prefillDestination, setPrefillDestination] = useState('');

  const scrollToEnquiry = (vehicleName = '', destinationName = '') => {
    if (vehicleName) setPrefillVehicle(vehicleName);
    if (destinationName) setPrefillDestination(destinationName);
    const el = document.getElementById('trip-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  // Highlight one flagship service from each category for clean homepage presentation
  const featuredServices = [
    serviceCategories[0].services[0], // Luxury Cars
    serviceCategories[0].services[1], // Airport Taxis
    serviceCategories[1].services[2], // Bus Tours
    serviceCategories[1].services[0], // Van Rentals
    serviceCategories[2].services[2], // Historical Tours
    serviceCategories[3].services[1], // Hotel Reservations
  ];

  // Highlight 6 diverse South India packages on Home, linking to full 30+ packages catalog
  const featuredPackages = [
    packages.find((p) => p.id === 'thanjavur-navagraha-heritage'),
    packages.find((p) => p.id === 'rameswaram-madurai-kanyakumari'),
    packages.find((p) => p.id === 'ooty-coonoor-nilgiris'),
    packages.find((p) => p.id === 'kerala-alleppey-munnar'),
    packages.find((p) => p.id === 'mysore-srirangapatna-ooty'),
    packages.find((p) => p.id === 'tirupati-kanipakam-srikalahasti'),
  ].filter(Boolean);
  const displayedPackages = featuredPackages.length >= 6 ? featuredPackages : packages.slice(0, 6);

  // Show 6 diverse featured vehicles on Home, linking to full 10-vehicle fleet page
  const featuredVehicles = vehicles.slice(0, 6);

  return (
    <>
      <SeoHead
        title="Shree Sai Tourism | Travel Agency & Vehicle Rental in Thiruvarur"
        description="Shree Sai Tourism in Thiruvarur, Tamil Nadu — 4.9/5 Google Rating (313 Reviews). Luxury cars, Urbania, Tempo Travellers, 40 Seater AC Bus, airport taxis, and South India tour packages."
      />

      {/* 1. HERO SECTION */}
      <section className="relative min-h-[82vh] flex items-center bg-[#0B192C] text-white overflow-hidden">
        <img
          src="/images/hero/tamilnadu-hero.jpg"
          alt="Shree Sai Tourism - Scenic Tamil Nadu Travel"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B192C]/92 via-[#0B192C]/78 to-[#0B192C]/45" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 w-full">
          <div className="max-w-3xl space-y-6">
            <GoogleRatingBadge variant="dark" />

            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.25em] text-[#D4AF37]">
                {pick(businessInfo.city)} • {pick(businessInfo.category)}
              </p>
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white">
                {businessInfo.name}
              </h1>
            </div>

            <div className="space-y-1.5 border-l-4 border-[#D4AF37] pl-4">
              <p className="text-lg sm:text-2xl font-bold text-[#D4AF37]">
                {businessInfo.tagline.ta}
              </p>
              <p className="text-base sm:text-xl font-medium text-white/95">
                {businessInfo.tagline.en}
              </p>
            </div>

            <p className="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {pick(businessInfo.heroDescription)}
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => scrollToEnquiry()}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#D4AF37] hover:bg-[#E7CA6A] text-[#0B192C] font-bold text-sm sm:text-base shadow-lg transition-colors cursor-pointer"
              >
                <span>{pick(uiText.buttons.bookTrip)}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-[#128C7E] hover:bg-[#0e7468] text-white font-bold text-sm sm:text-base shadow-lg transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>{pick(uiText.buttons.whatsappNow)}</span>
              </a>

              <a
                href={buildCallUrl()}
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/10 hover:bg-white/18 border border-white/25 text-white font-semibold text-sm sm:text-base backdrop-blur-xs transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4AF37]" />
                <span>{businessInfo.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STRIP BELOW HERO */}
      <section className="bg-[#0B192C] border-t border-white/10 text-white py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <span>{isTamil ? 'பாதுகாப்பான & சரியான நேர சேவை' : 'Safe & Punctual Travel Service'}</span>
            </div>
            <div className="flex items-center gap-3">
              <CarFront className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <span>{isTamil ? 'செடான் முதல் 40 இருக்கை ஏசி பேருந்து வரை' : 'Sedans to 40 Seater AC Buses'}</span>
            </div>
            <div className="flex items-center gap-3">
              <Users className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <span>{isTamil ? 'குடும்பம், ஆன்மீகம் & குழு சுற்றுலா' : 'Family, Pilgrimage & Group Tours'}</span>
            </div>
            <div className="flex items-center gap-3">
              <Compass className="w-5 h-5 text-[#D4AF37] shrink-0" />
              <span>{isTamil ? '4.9 ★ | 313 கூகுள் மதிப்புரைகள்' : '4.9 ★ | 313 Verified Google Reviews'}</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SHORT INTRODUCTION / ABOUT US */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div className="relative rounded-2xl overflow-hidden luxury-shadow border border-slate-200 aspect-[16/11]">
              <img
                src="/images/about/luxury-journey.jpg"
                alt="Shree Sai Tourism Comfortable Travel"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#0B192C]/90 backdrop-blur-xs text-white p-4 rounded-xl border border-[#D4AF37]/40">
                <p className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider">
                  {pick(businessInfo.city)}
                </p>
                <p className="text-sm font-medium mt-0.5">{pick(businessInfo.tagline)}</p>
              </div>
            </div>

            <div className="space-y-5">
              <SectionHeader
                align="left"
                eyebrow={pick(uiText.sections.aboutEyebrow)}
                title={pick(uiText.sections.aboutTitle)}
              />
              <p className="text-sm sm:text-base text-[#526077] leading-relaxed -mt-6">
                {isTamil
                  ? 'திருவாரூரைத் தலைமையிடமாகக் கொண்டு செயல்படும் ஸ்ரீ சாய் டூரிசம், குடும்ப சுற்றுலாக்கள், ஆலய தரிசனங்கள், கல்விப் பயணங்கள், விமான நிலையப் போக்குவரத்து மற்றும் குழு சுற்றுலாக்களுக்கு பாதுகாப்பான மற்றும் வசதியான பயண சேவைகளை வழங்குகிறது.'
                  : 'Based in Thiruvarur, Tamil Nadu, Shree Sai Tourism provides reliable tour planning and well-maintained rental vehicles for family vacations, temple circuits, corporate outings, airport transfers, and large group excursions.'}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#172033]">
                {(isTamil
                  ? [
                      'நம்பகமான & அனுபவம் மிக்க ஓட்டுநர்கள்',
                      'குடும்பம் மற்றும் குழு பயணங்களுக்கு ஏற்ற வாகனங்கள்',
                      'விமான நிலையம் & ரயில் நிலைய பிக்அப்-டிராப்',
                      'ஹோட்டல் மற்றும் அறை முன்பதிவு உதவி',
                    ]
                  : [
                      'Courteous drivers with strong route knowledge',
                      'Clean fleet from 4+1 sedans to 40 Seater AC Bus',
                      'Doorstep & airport pickup and drop-off',
                      'Hotel, room & air ticket booking assistance',
                    ]
                ).map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-sm font-semibold transition-colors"
                >
                  <span>{pick(uiText.nav.about)}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES PREVIEW */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={pick(uiText.sections.servicesEyebrow)}
            title={pick(uiText.sections.servicesTitle)}
            subtitle={
              isTamil
                ? 'சொகுசு கார்கள், ஏசி பேருந்துகள், ஆன்மீக & வரலாற்றுச் சுற்றுலாக்கள் மற்றும் தங்குமிட முன்பதிவு உட்பட 21 முழுமையான பயண சேவைகள்.'
                : 'From airport taxis and SUV rentals to 40-seater bus tours, sightseeing, air tickets, and hotel reservations—21 comprehensive services tailored for your trip.'
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredServices.map((svc) => (
              <ServiceCard key={svc.id} service={svc} />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-sm font-semibold shadow-md transition-colors"
            >
              <span>{pick(uiText.buttons.viewAllServices)}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. TOUR PACKAGES */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={pick(uiText.sections.packagesEyebrow)}
            title={pick(uiText.sections.packagesTitle)}
            subtitle={
              isTamil
                ? 'உங்கள் குடும்பம் மற்றும் குழு தேவைகளுக்கு ஏற்ப எளிதாக மாற்றிக்கொள்ளக்கூடிய தென்னிந்திய பயணத் திட்டங்கள்.'
                : 'Flexible South India sample itineraries designed around your preferred dates, pickup point, and vehicle choice.'
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedPackages.map((pkg) => (
              <PackageCard
                key={pkg.id}
                pkg={pkg}
                onViewDetails={setSelectedPackage}
                onEnquire={(dest) => scrollToEnquiry('', dest)}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/packages"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-[#D4AF37] text-sm font-semibold transition-colors"
            >
              <span>
                {isTamil
                  ? `அனைத்து ${packages.length} தென்னிந்திய தொகுப்புகளையும் பார்க்க`
                  : `Explore All ${packages.length} South India Packages`}
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 6. FEATURED VEHICLE FLEET */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={pick(uiText.sections.vehiclesEyebrow)}
            title={pick(uiText.sections.vehiclesTitle)}
            subtitle={
              isTamil
                ? '40 இருக்கை ஏசி பேருந்து, 21 இருக்கை கோச் வேன், அர்பேனியா, டெம்போ டிராவலர் மற்றும் சொகுசு கார்கள்.'
                : 'Explore our 40 Seater AC Bus, 21 Seater AC Coach Van, Urbania, Tempo Travellers, Innova Crysta, MPVs, and Sedans.'
            }
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVehicles.map((veh) => (
              <VehicleCard
                key={veh.id}
                vehicle={veh}
                onViewDetails={setSelectedVehicle}
                onEnquire={(name) => scrollToEnquiry(name, '')}
              />
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/vehicles"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-sm font-semibold shadow-md transition-colors"
            >
              <span>{pick(uiText.buttons.viewAllVehicles)}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. PHOTO GALLERY PREVIEW */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={pick(uiText.sections.galleryEyebrow)}
            title={pick(uiText.sections.galleryTitle)}
          />
          <PhotoGalleryBlock photos={galleryPhotos} showFilters={false} limit={8} />
          <div className="text-center mt-8">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border-2 border-[#0B192C] text-[#0B192C] hover:bg-[#0B192C] hover:text-[#D4AF37] text-sm font-semibold transition-colors"
            >
              <span>{pick(uiText.buttons.viewGallery)}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 8. CUSTOMER REVIEWS */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={pick(uiText.sections.reviewsEyebrow)}
            title={pick(uiText.sections.reviewsTitle)}
          />
          <ReviewsSectionContent />
        </div>
      </section>

      {/* 9. SPECIAL OFFERS */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={pick(uiText.sections.offersEyebrow)}
            title={pick(uiText.sections.offersTitle)}
          />
          <OffersGrid
            offers={offers}
            onEnquireOffer={(title) => scrollToEnquiry('', title)}
          />
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="py-16 sm:py-20 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={pick(uiText.sections.faqEyebrow)}
            title={pick(uiText.sections.faqTitle)}
          />
          <FaqAccordion items={faqItems} />
        </div>
      </section>

      {/* 11. ONLINE TRIP ENQUIRY & CONTACT SECTION */}
      <section id="trip-enquiry" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={pick(uiText.sections.enquiryEyebrow)}
            title={pick(uiText.sections.enquiryTitle)}
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <TripEnquiryForm
                preselectedVehicle={prefillVehicle}
                preselectedDestination={prefillDestination}
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <div className="bg-[#0B192C] text-white rounded-2xl p-6 sm:p-7 space-y-5 border border-[#D4AF37]/40 luxury-shadow">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                    {pick(uiText.sections.contactEyebrow)}
                  </span>
                  <h3 className="text-xl font-bold mt-1">{businessInfo.name}</h3>
                  <p className="text-xs text-slate-300 mt-1">{pick(businessInfo.category)}</p>
                </div>

                <div className="space-y-4 text-sm">
                  <a
                    href={buildCallUrl()}
                    className="flex items-start gap-3 hover:text-[#D4AF37] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-400">
                        {isTamil ? 'நேரடி அழைப்பு' : 'Phone Number'}
                      </p>
                      <p className="font-semibold">{businessInfo.phoneDisplay}</p>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 hover:text-[#D4AF37] transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-[#25D366] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-400">WhatsApp</p>
                      <p className="font-semibold">+91 94446 56367</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-slate-400">
                        {isTamil ? 'அலுவலக முகவரி' : 'Office Address'}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mt-0.5">
                        {pick(businessInfo.address)}
                      </p>
                    </div>
                  </div>
                </div>

                <a
                  href={buildMapsDirectionsUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E7CA6A] text-[#0B192C] text-xs font-bold transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>{pick(uiText.buttons.getDirections)}</span>
                </a>
              </div>

              <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm h-64 bg-[#F5F6F8]">
                <iframe
                  title="Shree Sai Tourism Location Map"
                  src={buildMapsEmbedUrl()}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <PackageModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onBookPackage={(dest) => scrollToEnquiry('', dest)}
      />

      <VehicleModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onBookVehicle={(vehName) => scrollToEnquiry(vehName, '')}
      />
    </>
  );
}
