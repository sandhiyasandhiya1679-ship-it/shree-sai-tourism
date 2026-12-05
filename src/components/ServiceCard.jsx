import {
  ArrowLeftRight,
  BedDouble,
  Building2,
  Bus,
  BusFront,
  CalendarCheck,
  Camera,
  CarFront,
  Crown,
  GraduationCap,
  Hotel,
  Landmark,
  MapPin,
  MessageCircle,
  Plane,
  PlaneLanding,
  ShieldCheck,
  Ship,
  Sparkles,
  UserCheck,
  Users,
  UsersRound,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/contact';

const iconMap = {
  Crown,
  PlaneLanding,
  CarFront,
  ArrowLeftRight,
  ShieldCheck,
  CalendarCheck,
  BusFront,
  Users,
  Bus,
  UsersRound,
  GraduationCap,
  Sparkles,
  UserCheck,
  Landmark,
  Building2,
  Camera,
  MapPin,
  Ship,
  Plane,
  Hotel,
  BedDouble,
};

export default function ServiceCard({ service }) {
  const { pick } = useLanguage();
  const Icon = iconMap[service.icon] || CarFront;
  const title = pick(service.title);

  return (
    <div className="group bg-white rounded-2xl border border-slate-200/90 p-5 sm:p-6 luxury-shadow hover:border-[#D4AF37]/70 transition-all duration-300 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="w-12 h-12 rounded-xl bg-[#0B192C] text-[#D4AF37] flex items-center justify-center group-hover:scale-105 transition-transform">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-base sm:text-lg font-bold text-[#0B192C]">{title}</h3>
        <p className="text-sm text-[#526077] leading-relaxed">{pick(service.description)}</p>
      </div>

      <a
        href={buildWhatsAppUrl(
          `Hello Shree Sai Tourism, I would like to enquire about your ${service.title.en} service.`
        )}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B192C] hover:text-[#B89323] pt-2 border-t border-slate-100 transition-colors"
      >
        <MessageCircle className="w-4 h-4 text-[#128C7E]" />
        <span>{pick(uiText.buttons.enquireNow)}</span>
      </a>
    </div>
  );
}
