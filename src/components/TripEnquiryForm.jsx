import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/DataContext';
import { uiText } from '../data/translations';
import { buildWhatsAppUrl, formatTripWhatsAppMessage } from '../utils/contact';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

function getTodayDateString() {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60 * 1000);
  return local.toISOString().split('T')[0];
}

export default function TripEnquiryForm({ preselectedVehicle = '', preselectedDestination = '' }) {
  const { pick, isTamil } = useLanguage();
  const { vehicles } = useSiteData();
  const today = getTodayDateString();

  const [form, setForm] = useState({
    customerName: '',
    mobileNumber: '',
    pickupLocation: '',
    destination: preselectedDestination,
    travelDate: '',
    returnDate: '',
    passengers: '2',
    preferredVehicle: preselectedVehicle,
    requirements: '',
  });

  useEffect(() => {
    if (preselectedVehicle || preselectedDestination) {
      setForm((prev) => ({
        ...prev,
        preferredVehicle: preselectedVehicle || prev.preferredVehicle,
        destination: preselectedDestination || prev.destination,
      }));
    }
  }, [preselectedVehicle, preselectedDestination]);

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedWhatsappUrl, setSubmittedWhatsappUrl] = useState('');
  const [saveNotice, setSaveNotice] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      nextErrors.customerName = isTamil
        ? 'தயவுசெய்து உங்கள் பெயரை உள்ளிடவும்.'
        : 'Please enter your full name.';
    }

    const digitsOnly = form.mobileNumber.replace(/[\s\-+]/g, '');
    const normalizedMobile = digitsOnly.startsWith('91') && digitsOnly.length === 12
      ? digitsOnly.slice(2)
      : digitsOnly.startsWith('0') && digitsOnly.length === 11
      ? digitsOnly.slice(1)
      : digitsOnly;

    if (!/^[6-9]\d{9}$/.test(normalizedMobile)) {
      nextErrors.mobileNumber = isTamil
        ? 'சரியான 10 இலக்க இந்திய அலைபேசி எண்ணை உள்ளிடவும்.'
        : 'Please enter a valid 10-digit Indian mobile number.';
    }

    if (!form.pickupLocation.trim()) {
      nextErrors.pickupLocation = isTamil
        ? 'புறப்படும் இடத்தை உள்ளிடவும்.'
        : 'Please enter the pickup location.';
    }

    if (!form.destination.trim()) {
      nextErrors.destination = isTamil
        ? 'செல்ல வேண்டிய இடத்தை உள்ளிடவும்.'
        : 'Please enter your destination.';
    }

    if (!form.travelDate) {
      nextErrors.travelDate = isTamil
        ? 'பயணத் தேதியைத் தேர்ந்தெடுக்கவும்.'
        : 'Please select a travel date.';
    } else if (form.travelDate < today) {
      nextErrors.travelDate = isTamil
        ? 'பயணத் தேதி இன்றைய தேதி அல்லது அதற்குப் பிறகாக இருக்க வேண்டும்.'
        : 'Travel date cannot be in the past.';
    }

    if (form.returnDate && form.travelDate && form.returnDate < form.travelDate) {
      nextErrors.returnDate = isTamil
        ? 'திரும்பும் தேதி பயணத் தேதிக்கு முன்பாக இருக்கக் கூடாது.'
        : 'Return date cannot be earlier than the travel date.';
    }

    const pax = Number(form.passengers);
    if (!pax || pax < 1 || pax > 150) {
      nextErrors.passengers = isTamil
        ? 'சரியான பயணிகள் எண்ணிக்கையை உள்ளிடவும்.'
        : 'Please enter a valid passenger count (1–150).';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    setSaveNotice('');
    const message = formatTripWhatsAppMessage(form);
    const waUrl = buildWhatsAppUrl(message);

    if (isSupabaseConfigured && supabase) {
      try {
        const { error } = await supabase.from('enquiries').insert([
          {
            customer_name: form.customerName.trim(),
            mobile_number: form.mobileNumber.trim(),
            pickup_location: form.pickupLocation.trim(),
            destination: form.destination.trim(),
            travel_date: form.travelDate,
            return_date: form.returnDate || null,
            passengers: Number(form.passengers),
            preferred_vehicle: form.preferredVehicle || 'Any / Need Suggestion',
            requirements: form.requirements.trim() || null,
          },
        ]);
        if (error) {
          setSaveNotice(
            isTamil
              ? 'உங்கள் விவரங்கள் வாட்ஸ்அப் வழியாக அனுப்பத் தயாராக உள்ளன.'
              : 'Your enquiry message is ready to send via WhatsApp.'
          );
        }
      } catch {
        // Gracefully continue to WhatsApp preparation
      }
    }

    setSubmittedWhatsappUrl(waUrl);
    setSubmitting(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 luxury-shadow p-6 sm:p-8">
      {submittedWhatsappUrl ? (
        <div className="text-center py-6 space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div className="space-y-2 max-w-lg mx-auto">
            <h3 className="text-xl font-bold text-[#0B192C]">
              {pick(uiText.form.successTitle)}
            </h3>
            <p className="text-sm text-[#526077] leading-relaxed">
              {pick(uiText.form.successBody)}
            </p>
            {saveNotice && (
              <p className="text-xs text-[#B89323] font-medium">{saveNotice}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <a
              href={submittedWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#128C7E] hover:bg-[#0e7468] text-white font-semibold text-sm shadow-md transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              <span>{pick(uiText.buttons.sendViaWhatsapp)}</span>
            </a>
            <button
              type="button"
              onClick={() => setSubmittedWhatsappUrl('')}
              className="w-full sm:w-auto px-5 py-3.5 rounded-xl border border-slate-300 text-sm font-semibold text-[#0B192C] hover:bg-slate-50 cursor-pointer"
            >
              {isTamil ? 'மற்றொரு விசாரணை செய்ய' : 'Submit Another Enquiry'}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Customer Name */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
                {pick(uiText.form.customerName)} *
              </label>
              <input
                type="text"
                name="customerName"
                value={form.customerName}
                onChange={handleChange}
                placeholder={isTamil ? 'உங்கள் பெயர்' : 'e.g. Rajesh Kumar'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm"
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.customerName}
                </p>
              )}
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
                {pick(uiText.form.mobileNumber)} *
              </label>
              <input
                type="tel"
                name="mobileNumber"
                value={form.mobileNumber}
                onChange={handleChange}
                placeholder="e.g. 9444656367"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm"
              />
              {errors.mobileNumber && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.mobileNumber}
                </p>
              )}
            </div>

            {/* Pickup Location */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
                {pick(uiText.form.pickupLocation)} *
              </label>
              <input
                type="text"
                name="pickupLocation"
                value={form.pickupLocation}
                onChange={handleChange}
                placeholder={isTamil ? 'எ.கா. திருவாரூர்' : 'e.g. Thiruvarur / Trichy Airport'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm"
              />
              {errors.pickupLocation && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.pickupLocation}
                </p>
              )}
            </div>

            {/* Destination */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
                {pick(uiText.form.destination)} *
              </label>
              <input
                type="text"
                name="destination"
                value={form.destination}
                onChange={handleChange}
                placeholder={isTamil ? 'எ.கா. ஊட்டி / இராமேஸ்வரம்' : 'e.g. Ooty / Rameswaram'}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm"
              />
              {errors.destination && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.destination}
                </p>
              )}
            </div>

            {/* Travel Date */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
                {pick(uiText.form.travelDate)} *
              </label>
              <input
                type="date"
                name="travelDate"
                min={today}
                value={form.travelDate}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm"
              />
              {errors.travelDate && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.travelDate}
                </p>
              )}
            </div>

            {/* Return Date */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
                {pick(uiText.form.returnDate)}
              </label>
              <input
                type="date"
                name="returnDate"
                min={form.travelDate || today}
                value={form.returnDate}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm"
              />
              {errors.returnDate && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.returnDate}
                </p>
              )}
            </div>

            {/* Number of Passengers */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
                {pick(uiText.form.passengers)} *
              </label>
              <input
                type="number"
                name="passengers"
                min="1"
                max="150"
                value={form.passengers}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm"
              />
              {errors.passengers && (
                <p className="mt-1 text-xs text-red-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  {errors.passengers}
                </p>
              )}
            </div>

            {/* Preferred Vehicle */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
                {pick(uiText.form.preferredVehicle)}
              </label>
              <select
                name="preferredVehicle"
                value={form.preferredVehicle}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm bg-white"
              >
                <option value="">{pick(uiText.form.anyVehicle)}</option>
                {vehicles.map((veh) => (
                  <option key={veh.id} value={veh.name}>
                    {isTamil ? veh.nameTa : veh.name} ({pick(veh.seating)})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Additional Requirements */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-[#0B192C] mb-1.5">
              {pick(uiText.form.requirements)}
            </label>
            <textarea
              name="requirements"
              rows={3}
              value={form.requirements}
              onChange={handleChange}
              placeholder={
                isTamil
                  ? 'ஹோட்டல் தேவை, ஏசி விருப்பம், அல்லது சிறப்பு நிறுத்தங்கள் போன்றவற்றை குறிப்பிடவும்...'
                  : 'Mention hotel needs, AC preference, luggage, or special stops...'
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm"
            />
          </div>

          {/* Disclaimer */}
          <p className="text-xs text-[#526077] bg-[#F5F6F8] border border-slate-200 rounded-xl px-3.5 py-2.5 leading-relaxed">
            {pick(uiText.form.enquiryNote)}
          </p>

          <button
            type="submit"
            disabled={submitting}
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B192C] hover:bg-[#132743] text-white font-semibold text-sm shadow-md transition-colors cursor-pointer disabled:opacity-60"
          >
            <Send className="w-4 h-4 text-[#D4AF37]" />
            <span>
              {submitting
                ? isTamil
                  ? 'தயாராகிறது...'
                  : 'Preparing Enquiry...'
                : pick(uiText.buttons.submitEnquiry)}
            </span>
          </button>
        </form>
      )}
    </div>
  );
}
