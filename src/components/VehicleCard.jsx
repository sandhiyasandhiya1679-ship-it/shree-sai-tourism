import { useState } from 'react';
import { Check, Eye, MessageCircle, Snowflake, Users, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { uiText } from '../data/translations';
import { buildWhatsAppUrl } from '../utils/contact';

export function VehicleModal({ vehicle, onClose, onBookVehicle }) {
  const { pick, isTamil } = useLanguage();
  const [activeImage, setActiveImage] = useState(0);

  if (!vehicle) return null;
  const photos = vehicle.gallery?.length ? vehicle.gallery : [vehicle.image];
  const vehicleTitle = isTamil ? vehicle.nameTa : vehicle.name;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B192C]/80 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={vehicleTitle}
    >
      <div
        className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-[#D4AF37]/30"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-xs px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-[#B89323]">
              {pick(vehicle.category)}
            </span>
            <h3 className="text-xl font-bold text-[#0B192C]">{vehicleTitle}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
            aria-label={pick(uiText.buttons.close)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#F5F6F8]">
            <img
              src={photos[activeImage]}
              alt={vehicleTitle}
              className="w-full h-full object-cover"
            />
          </div>

          {photos.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-1">
              {photos.map((src, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`h-16 w-24 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer ${
                    idx === activeImage ? 'border-[#D4AF37]' : 'border-transparent opacity-70'
                  }`}
                >
                  <img src={src} alt={`${vehicleTitle} ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F5F6F8] border border-slate-200/70">
              <Users className="w-5 h-5 text-[#B89323] shrink-0" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#526077]">
                  {isTamil ? 'இருக்கை வசதி' : 'Seating Capacity'}
                </p>
                <p className="text-sm font-semibold text-[#0B192C]">{pick(vehicle.seating)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#F5F6F8] border border-slate-200/70">
              <Snowflake className="w-5 h-5 text-[#B89323] shrink-0" />
              <div>
                <p className="text-[11px] uppercase tracking-wider text-[#526077]">
                  {isTamil ? 'ஏசி தகவல்' : 'AC Information'}
                </p>
                <p className="text-sm font-semibold text-[#0B192C]">{pick(vehicle.acStatus)}</p>
              </div>
            </div>
          </div>

          <p className="text-sm sm:text-base text-[#172033] leading-relaxed">
            {pick(vehicle.description)}
          </p>

          {vehicle.highlights && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {pick(vehicle.highlights).map((item, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-[#172033]">
                  <span className="w-5 h-5 rounded-full bg-[#FBF6E6] text-[#B89323] flex items-center justify-center shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-2 border-t border-slate-100">
            <a
              href={buildWhatsAppUrl(
                `Hello Shree Sai Tourism, I would like to enquire about renting the ${vehicle.name} (${vehicle.seating.en}). Please share availability.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#128C7E] hover:bg-[#0e7468] text-white text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{pick(uiText.buttons.whatsappNow)}</span>
            </a>
            {onBookVehicle && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookVehicle(vehicle.name);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>{pick(uiText.buttons.enquireRental)}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VehicleCard({ vehicle, onViewDetails, onEnquire }) {
  const { pick, isTamil } = useLanguage();
  const title = isTamil ? vehicle.nameTa : vehicle.name;

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden luxury-shadow hover:border-[#D4AF37]/70 transition-all duration-300 flex flex-col">
      <div
        className="relative aspect-[16/10] bg-[#F5F6F8] overflow-hidden cursor-pointer"
        onClick={() => onViewDetails(vehicle)}
      >
        <img
          src={vehicle.image}
          alt={title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#0B192C]/88 backdrop-blur-xs text-[#D4AF37] text-[11px] font-semibold uppercase tracking-wider">
          {pick(vehicle.category)}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-3">
          <h3 className="text-lg font-bold text-[#0B192C] leading-snug">{title}</h3>

          <div className="flex flex-wrap gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F5F6F8] text-[#0B192C] font-medium">
              <Users className="w-3.5 h-3.5 text-[#B89323]" />
              {pick(vehicle.seating)}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-medium ${
                vehicle.acConfirmed
                  ? 'bg-emerald-50 text-emerald-800 border border-emerald-200/70'
                  : 'bg-[#FBF6E6] text-[#8a6d14] border border-[#D4AF37]/30'
              }`}
            >
              <Snowflake className="w-3.5 h-3.5 shrink-0" />
              {pick(vehicle.acStatus)}
            </span>
          </div>

          <p className="text-sm text-[#526077] leading-relaxed line-clamp-2">
            {pick(vehicle.description)}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onViewDetails(vehicle)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl border border-slate-300 hover:border-[#0B192C] text-[#0B192C] text-xs font-semibold transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{pick(uiText.buttons.viewDetails)}</span>
          </button>

          {onEnquire ? (
            <button
              type="button"
              onClick={() => onEnquire(vehicle.name)}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-xs font-semibold transition-colors cursor-pointer"
            >
              <span>{pick(uiText.buttons.enquireRental)}</span>
            </button>
          ) : (
            <a
              href={buildWhatsAppUrl(
                `Hello Shree Sai Tourism, I would like to enquire for renting ${vehicle.name} (${vehicle.seating.en}).`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-[#D4AF37] text-xs font-semibold transition-colors"
            >
              <span>{pick(uiText.buttons.enquireRental)}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
