import { ExternalLink, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { businessInfo } from '../data/businessInfo';
import { uiText } from '../data/translations';
import { buildCallUrl, buildMapsDirectionsUrl, buildMapsEmbedUrl, buildWhatsAppUrl } from '../utils/contact';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import GoogleRatingBadge from '../components/GoogleRatingBadge';
import TripEnquiryForm from '../components/TripEnquiryForm';

export default function ContactPage() {
  const { pick, isTamil } = useLanguage();

  return (
    <>
      <SeoHead
        title="Contact Us & Online Trip Enquiry | Shree Sai Tourism – Thiruvarur"
        description="Contact Shree Sai Tourism at 4, Sivasakthi Complex, Nagai Bye Pass Road, Thiruvarur. Call 094446 56367 or enquire on WhatsApp for tours and vehicle rentals."
      />

      <PageBanner
        eyebrow={pick(uiText.sections.contactEyebrow)}
        title={pick(uiText.sections.contactTitle)}
        subtitle={
          isTamil
            ? 'திருவாரூர் அலுவலக முகவரி, தொலைபேசி எண், வாட்ஸ்அப் மற்றும் ஆன்லைன் பயண விசாரணை படிவம்.'
            : 'Reach our Thiruvarur travel desk by phone, WhatsApp, or submit your trip details below for manual availability confirmation.'
        }
      />

      <section id="enquiry" className="py-16 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Info Cards */}
            <div className="lg:col-span-5 space-y-5">
              <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 luxury-shadow space-y-5">
                <div className="space-y-2">
                  <GoogleRatingBadge />
                  <h2 className="text-2xl font-bold text-[#0B192C] pt-2">
                    {businessInfo.name}
                  </h2>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B89323]">
                    {pick(businessInfo.category)} • {pick(businessInfo.city)}
                  </p>
                </div>

                <div className="space-y-4 text-sm border-t border-slate-100 pt-4">
                  <a
                    href={buildCallUrl()}
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#F5F6F8] hover:bg-[#FBF6E6] transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#B89323] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#526077]">
                        {isTamil ? 'தொலைபேசி எண்' : 'Direct Phone'}
                      </p>
                      <p className="font-bold text-[#0B192C]">{businessInfo.phoneDisplay}</p>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-3 rounded-xl bg-[#F5F6F8] hover:bg-emerald-50 transition-colors"
                  >
                    <MessageCircle className="w-5 h-5 text-[#128C7E] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#526077]">WhatsApp</p>
                      <p className="font-bold text-[#0B192C]">+91 94446 56367</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 p-3 rounded-xl bg-[#F5F6F8]">
                    <MapPin className="w-5 h-5 text-[#B89323] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs text-[#526077]">
                        {isTamil ? 'அலுவலக முகவரி' : 'Business Address'}
                      </p>
                      <p className="text-xs sm:text-sm text-[#172033] leading-relaxed mt-0.5">
                        {pick(businessInfo.address)}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={buildMapsDirectionsUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-xs font-bold transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>{pick(uiText.buttons.getDirections)}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#128C7E] hover:bg-[#0e7468] text-white text-xs font-bold transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{pick(uiText.buttons.whatsappNow)}</span>
                  </a>
                </div>
              </div>

              <div className="bg-[#0B192C] text-slate-200 rounded-2xl p-5 border border-[#D4AF37]/30 flex items-start gap-3 text-xs leading-relaxed">
                <ShieldCheck className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <p>{pick(uiText.form.enquiryNote)}</p>
              </div>
            </div>

            {/* Right Trip Enquiry Form */}
            <div className="lg:col-span-7">
              <TripEnquiryForm />
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="rounded-2xl overflow-hidden border border-slate-200 luxury-shadow bg-white">
            <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-[#0B192C]">
                {isTamil ? 'கூகுள் மேப் இருப்பிடம்' : 'Find Us on Google Maps'}
              </h3>
              <a
                href={buildMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-[#B89323] hover:underline inline-flex items-center gap-1"
              >
                <span>{pick(uiText.buttons.getDirections)}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="h-80 sm:h-96 w-full bg-[#F5F6F8]">
              <iframe
                title="Shree Sai Tourism Google Map"
                src={buildMapsEmbedUrl()}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
