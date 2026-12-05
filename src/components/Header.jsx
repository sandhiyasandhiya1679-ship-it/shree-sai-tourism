import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Globe, Menu, MessageCircle, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { businessInfo } from '../data/businessInfo';
import { buildCallUrl, buildWhatsAppUrl } from '../utils/contact';

const navLinks = [
  { to: '/', key: 'home' },
  { to: '/about', key: 'about' },
  { to: '/packages', key: 'packages' },
  { to: '/vehicles', key: 'vehicles' },
  { to: '/gallery', key: 'gallery' },
  { to: '/reviews', key: 'reviews' },
  { to: '/offers', key: 'offers' },
  { to: '/contact', key: 'contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { language, toggleLanguage, pick } = useLanguage();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top utility strip on desktop */}
      <div className="bg-[#0B192C] text-slate-200 text-xs py-1.5 px-4 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="flex items-center gap-2">
            <span className="text-[#D4AF37] font-semibold">
              {businessInfo.googleRating} ★★★★★
            </span>
            <span className="text-slate-400">|</span>
            <span>
              {businessInfo.googleReviewCount}{' '}
              {language === 'ta' ? 'கூகுள் மதிப்புரைகள்' : 'Google Reviews'}
            </span>
            <span className="text-slate-400">•</span>
            <span className="text-slate-300">{pick(businessInfo.city)}</span>
          </p>
          <p className="font-medium text-[#D4AF37]">
            {pick(businessInfo.tagline)}
          </p>
        </div>
      </div>

      {/* Main sticky navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 gap-3">
          <Link to="/" onClick={() => setMobileOpen(false)} className="shrink-0">
            <BrandLogo size="sm" />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-1" aria-label="Main Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `px-2.5 py-2 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#0B192C] bg-[#FBF6E6] font-semibold border-b-2 border-[#D4AF37]'
                      : 'text-[#172033] hover:text-[#0B192C] hover:bg-slate-100'
                  }`
                }
              >
                {pick(uiText.nav[item.key])}
              </NavLink>
            ))}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-300 hover:border-[#D4AF37] bg-[#F5F6F8] text-[#0B192C] text-xs font-semibold transition-colors cursor-pointer"
              aria-label="Switch Language between English and Tamil"
            >
              <Globe className="w-3.5 h-3.5 text-[#B89323]" />
              <span>{language === 'en' ? 'தமிழ்' : 'English'}</span>
            </button>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#128C7E] hover:bg-[#0e7468] text-white text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{pick(uiText.buttons.whatsappNow)}</span>
            </a>

            <a
              href={buildCallUrl()}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#0B192C] hover:bg-[#132743] text-white border border-[#D4AF37]/50 text-xs font-semibold transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{businessInfo.phoneDisplay}</span>
            </a>

            {/* Mobile/Tablet menu toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="xl:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#0B192C] hover:bg-slate-100 border border-slate-200 cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-4 shadow-lg">
          <nav className="grid grid-cols-2 gap-2 mb-4" aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#0B192C] text-[#D4AF37] font-semibold'
                      : 'bg-[#F5F6F8] text-[#172033] hover:bg-slate-200'
                  }`
                }
              >
                {pick(uiText.nav[item.key])}
              </NavLink>
            ))}
          </nav>

          <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-[#128C7E] text-white text-xs font-semibold"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{pick(uiText.buttons.whatsappNow)}</span>
            </a>
            <a
              href={buildCallUrl()}
              className="inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg bg-[#0B192C] text-[#D4AF37] text-xs font-semibold"
            >
              <Phone className="w-4 h-4" />
              <span>{businessInfo.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
