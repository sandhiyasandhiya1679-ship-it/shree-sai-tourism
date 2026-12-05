import { Link } from 'react-router-dom';
import { Award, CheckCircle2, Compass, HeartHandshake, ShieldCheck, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { businessInfo } from '../data/businessInfo';
import { uiText } from '../data/translations';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import GoogleRatingBadge from '../components/GoogleRatingBadge';
import SectionHeader from '../components/SectionHeader';

export default function AboutPage() {
  const { pick, isTamil } = useLanguage();

  const pillars = [
    {
      icon: ShieldCheck,
      title: { en: 'Safe & Reliable Transportation', ta: 'பாதுகாப்பான மற்றும் நம்பகமான போக்குவரத்து' },
      desc: {
        en: 'Every vehicle is regularly checked for cleanliness, mechanical safety, and comfortable seating before departure.',
        ta: 'ஒவ்வொரு பயணத்திற்கும் முன்பு வாகனங்களின் தூய்மை மற்றும் பாதுகாப்பு முழுமையாக சரிபார்க்கப்படுகிறது.',
      },
    },
    {
      icon: Users,
      title: { en: 'Family & Group Travel Experts', ta: 'குடும்பம் மற்றும் குழுப் பயண நிபுணர்கள்' },
      desc: {
        en: 'Whether you are a couple in a sedan or a 40-member pilgrimage group, we match the right vehicle and pacing to your group.',
        ta: 'சிறிய குடும்பங்கள் முதல் 40 பேர் கொண்ட குழு சுற்றுலா வரை அனைவருக்கும் ஏற்ற வாகனங்களை வழங்குகிறோம்.',
      },
    },
    {
      icon: HeartHandshake,
      title: { en: 'Customer-Focused Hospitality', ta: 'வாடிக்கையாளர் நலன் சார்ந்த சேவை' },
      desc: {
        en: 'Courteous drivers, punctual pickups, and attentive assistance for hotels, airport transfers, and sightseeing stops.',
        ta: 'பணிவான ஓட்டுநர்கள், சரியான நேரத்தில் பிக்அப் மற்றும் ஹோட்டல் முன்பதிவு உள்ளிட்ட முழுமையான உதவி.',
      },
    },
    {
      icon: Compass,
      title: { en: 'Regional Route Knowledge', ta: 'சிறந்த வழித்தட அனுபவம்' },
      desc: {
        en: 'Deep familiarity with Tamil Nadu temple circuits, hill stations, coastal towns, and South Indian tourist routes.',
        ta: 'தமிழ்நாடு ஆலயத் தலங்கள், மலைவாசஸ்தலங்கள் மற்றும் தென்னிந்திய சுற்றுலா வழித்தடங்களில் சிறந்த அனுபவம்.',
      },
    },
  ];

  return (
    <>
      <SeoHead
        title="About Us | Shree Sai Tourism – Thiruvarur"
        description="Learn about Shree Sai Tourism in Thiruvarur, Tamil Nadu. Safe, reliable travel agency and vehicle rental services for families and groups."
      />

      <PageBanner
        eyebrow={pick(uiText.sections.aboutEyebrow)}
        title={pick(uiText.sections.aboutTitle)}
        subtitle={pick(businessInfo.tagline)}
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-5">
              <GoogleRatingBadge />
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B192C]">
                {isTamil
                  ? 'திருவாரூரில் உங்கள் நம்பகமான பயணத் துணை'
                  : 'Your Dedicated Travel Partner in Thiruvarur'}
              </h2>
              <p className="text-sm sm:text-base text-[#526077] leading-relaxed">
                {isTamil
                  ? 'ஸ்ரீ சாய் டூரிசம் என்பது திருவாரூர், தமிழ்நாட்டில் செயல்படும் முழுமையான சுற்றுலா மற்றும் வாகன வாடகை நிறுவனமாகும். குடும்ப சுற்றுலாக்கள், ஆன்மீகப் பயணங்கள், கல்விச் சுற்றுலாக்கள், விமான நிலைய டாக்ஸி மற்றும் வெளியூர் பயணங்களை மனநிறைவுடன் ஏற்பாடு செய்கிறோம்.'
                  : 'Shree Sai Tourism is a full-service travel agency located in Thiruvarur, Tamil Nadu. We specialize in safe, comfortable vehicle rentals, customized family vacations, pilgrimage tours, educational excursions, airport pickups, and hotel reservation support.'}
              </p>
              <p className="text-sm sm:text-base text-[#526077] leading-relaxed">
                {isTamil
                  ? '4+1 செடான் கார்கள் முதல் 40 இருக்கை ஏசி பேருந்துகள் வரை பல்வேறு இருக்கை வசதிகளுடன், உங்கள் பயணத் திட்டத்திற்கு ஏற்ப சரியான வாகனத்தைத் தேர்ந்தெடுக்க உதவுகிறோம்.'
                  : 'From compact 4+1 sedans and 7+1 Innova Crysta MPVs to Force Urbania, Tempo Travellers, 21 Seater AC Coach Van, and 40 Seater AC Bus options, we prioritize passenger comfort and dependable scheduling.'}
              </p>

              <ul className="space-y-2.5 text-sm text-[#172033]">
                {(isTamil
                  ? [
                      'உங்கள் பயணம்... எங்கள் பொறுப்பு! என்ற தாரக மந்திரத்துடன் சேவை',
                      'வெளியூர் மற்றும் உள்ளூர் பயணங்களுக்கு வெளிப்படையான தகவல்',
                      'ஹோட்டல், அறை மற்றும் விமான டிக்கெட் முன்பதிவு வழிகாட்டுதல்',
                    ]
                  : [
                      'Guided by our promise: "Your Journey... Our Responsibility!"',
                      'Transparent manual confirmation for vehicle availability and schedules',
                      'Complete support for sightseeing, hotel stays, and airport connectivity',
                    ]
                ).map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl overflow-hidden border border-slate-200 luxury-shadow aspect-[16/11]">
              <img
                src="/images/about/luxury-journey.jpg"
                alt="Shree Sai Tourism fleet on scenic highway"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div>
            <SectionHeader
              eyebrow={isTamil ? 'எங்கள் தனித்துவம்' : 'Why Travel With Us'}
              title={
                isTamil
                  ? 'வசதியான, பாதுகாப்பான பயணத்திற்கான முக்கிய அம்சங்கள்'
                  : 'Built Around Comfort, Punctuality & Care'
              }
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {pillars.map((pillar, idx) => {
                const Icon = pillar.icon || Award;
                return (
                  <div
                    key={idx}
                    className="bg-[#F5F6F8] rounded-2xl p-6 border border-slate-200 space-y-3"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#0B192C] text-[#D4AF37] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-bold text-[#0B192C]">{pick(pillar.title)}</h3>
                    <p className="text-sm text-[#526077] leading-relaxed">{pick(pillar.desc)}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-[#0B192C] rounded-2xl p-8 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <h3 className="text-xl sm:text-2xl font-bold">
                {isTamil
                  ? 'உங்கள் அடுத்த பயணத்தைத் திட்டமிடத் தயாரா?'
                  : 'Ready to Plan Your Next Trip?'}
              </h3>
              <p className="text-sm text-slate-300">
                {isTamil
                  ? 'எங்கள் 10 வாகனங்கள் மற்றும் 21 பயண சேவைகளைப் பார்வையிடுங்கள்.'
                  : 'Explore our 10-vehicle fleet and 21 travel services or send an instant enquiry.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link
                to="/vehicles"
                className="px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E7CA6A] text-[#0B192C] text-sm font-bold"
              >
                {pick(uiText.nav.vehicles)}
              </Link>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-xl border border-white/30 hover:border-[#D4AF37] text-white text-sm font-semibold"
              >
                {pick(uiText.nav.contact)}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
