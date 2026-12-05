import { Link } from 'react-router-dom';
import { ExternalLink, MapPin, MessageCircle, Phone, Star } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { businessInfo } from '../data/businessInfo';
import { uiText } from '../data/translations';
import { buildCallUrl, buildMapsDirectionsUrl, buildWhatsAppUrl } from '../utils/contact';

export default function Footer() {
  const { pick, isTamil } = useLanguage();
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { to: '/', label: pick(uiText.nav.home) },
    { to: '/about', label: pick(uiText.nav.about) },
    { to: '/packages', label: pick(uiText.nav.packages) },
    { to: '/vehicles', label: pick(uiText.nav.vehicles) },
    { to: '/gallery', label: pick(uiText.nav.gallery) },
    { to: '/reviews', label: pick(uiText.nav.reviews) },
    { to: '/offers', label: pick(uiText.nav.offers) },
    { to: '/contact', label: pick(uiText.nav.contact) },
  ];

  const coreServices = isTamil
    ? [
        'சொகுசு கார்கள் & எஸ்யூவி',
        'விமான நிலைய டாக்ஸி',
        '40 இருக்கை ஏசி பேருந்து',
        'அர்பேனியா & டெம்போ டிராவலர்',
        'வரலாற்று & ஆலய சுற்றுலா',
        'ஹோட்டல் & விமான டிக்கெட்',
      ]
    : [
        'Luxury Cars & SUV Rentals',
        'Airport Pickup & Drop-off',
        '40 Seater AC Bus & Coach Vans',
        'Urbania & Tempo Travellers',
        'Historical, Family & Group Tours',
        'Hotel & Air Ticket Reservations',
      ];

  return (
    <footer className="bg-[#0B192C] text-slate-300 border-t border-[#D4AF37]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <BrandLogo light />
            <p className="text-sm font-semibold text-[#D4AF37]">
              {businessInfo.tagline.ta}
              <span className="block text-white/90 font-medium mt-0.5">
                {businessInfo.tagline.en}
              </span>
            </p>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              {pick(uiText.footer.intro)}
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-[#D4AF37]/30 text-xs text-white">
              <Star className="w-3.5 h-3.5 fill-[#D4AF37] text-[#D4AF37]" />
              <span className="font-semibold">{businessInfo.googleRating} / 5</span>
              <span className="text-slate-400">|</span>
              <span>{businessInfo.googleReviewCount} Google Reviews</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {pick(uiText.footer.quickLinks)}
            </h3>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2.5 text-sm">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="hover:text-[#D4AF37] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">
              {pick(uiText.footer.popularServices)}
            </h3>
            <ul className="space-y-2.5 text-sm">
              {coreServices.map((svc) => (
                <li key={svc}>
                  <Link
                    to="/services"
                    className="hover:text-[#D4AF37] transition-colors inline-flex items-center gap-1.5"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]/60" />
                    {svc}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider">
              {pick(uiText.footer.contactInfo)}
            </h3>
            <div className="space-y-3 text-sm">
              <a
                href={buildCallUrl()}
                className="flex items-start gap-3 hover:text-[#D4AF37] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <span>{businessInfo.phoneDisplay}</span>
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 hover:text-[#D4AF37] transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] shrink-0 mt-1" />
                <span>WhatsApp: +91 94446 56367</span>
              </a>

              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-1" />
                <p className="text-xs leading-relaxed text-slate-300">
                  {pick(businessInfo.address)}
                </p>
              </div>

              <a
                href={buildMapsDirectionsUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold text-[#D4AF37] hover:underline pt-1"
              >
                <span>{pick(uiText.buttons.getDirections)}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>
            © {currentYear} {businessInfo.name}. {pick(uiText.footer.rights)}
          </p>
          <div className="flex items-center gap-4">
            <Link to="/contact#enquiry" className="hover:text-[#D4AF37] transition-colors">
              {pick(uiText.buttons.bookTrip)}
            </Link>
            <span>•</span>
            <Link to="/admin" className="hover:text-[#D4AF37] transition-colors">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
