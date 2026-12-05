import { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/DataContext';
import { uiText } from '../data/translations';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import VehicleCard, { VehicleModal } from '../components/VehicleCard';
import SectionHeader from '../components/SectionHeader';
import TripEnquiryForm from '../components/TripEnquiryForm';

const vehicleFilters = [
  { id: 'all', label: { en: 'All 10 Vehicles', ta: 'அனைத்து 10 வாகனங்கள்' } },
  { id: 'bus-coach', label: { en: 'Bus & Coach Vans', ta: 'பேருந்து & கோச் வேன்' } },
  { id: 'vans', label: { en: 'Urbania & Tempo Traveller', ta: 'அர்பேனியா & டெம்போ டிராவலர்' } },
  { id: 'mpv', label: { en: 'Innova, Rumion & Ertiga', ta: 'இன்னோவா, ரூமியன் & எர்டிகா' } },
  { id: 'sedan', label: { en: 'Dzire & Etios Sedans', ta: 'டிசையர் & எட்டியோஸ் செடான்' } },
];

function matchesFilter(vehicle, filterId) {
  if (filterId === 'all') return true;
  const cat = vehicle.category.en.toLowerCase();
  if (filterId === 'bus-coach') return cat.includes('bus') || cat.includes('coach');
  if (filterId === 'vans') return cat.includes('luxury van') || cat.includes('tempo');
  if (filterId === 'mpv') return cat.includes('mpv');
  if (filterId === 'sedan') return cat.includes('sedan');
  return true;
}

export default function VehiclesPage() {
  const { pick, isTamil } = useLanguage();
  const { vehicles } = useSiteData();
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [enquireVehicle, setEnquireVehicle] = useState('');

  const filtered = vehicles.filter((v) => matchesFilter(v, activeFilter));

  const handleEnquire = (vehicleName) => {
    setEnquireVehicle(vehicleName);
    const el = document.getElementById('vehicle-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="Vehicle Fleet Rental in Thiruvarur | Shree Sai Tourism"
        description="Rent 40 Seater AC Bus, 21 Seater AC Coach Van, 16 Seater Urbania, 18 & 12 Seater Tempo Travellers, Innova Crysta, Toyota Rumion, Maruti Ertiga, Dzire & Toyota Etios in Thiruvarur."
      />

      <PageBanner
        eyebrow={pick(uiText.sections.vehiclesEyebrow)}
        title={pick(uiText.sections.vehiclesTitle)}
        subtitle={
          isTamil
            ? 'குடும்ப சுற்றுலா முதல் பெரிய குழுப் பயணங்கள் வரை அனைத்துத் தேவைகளுக்கும் ஏற்ற 10 வாகனங்கள்.'
            : 'Browse all 10 vehicles in our fleet—from compact sedans to 40-seater AC luxury tourist buses.'
        }
      />

      <section className="py-16 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="flex flex-wrap items-center justify-center gap-2">
            {vehicleFilters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeFilter === f.id
                    ? 'bg-[#0B192C] text-[#D4AF37] shadow-sm'
                    : 'bg-white text-[#172033] border border-slate-200 hover:border-[#D4AF37]'
                }`}
              >
                {pick(f.label)}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onViewDetails={setSelectedVehicle}
                onEnquire={handleEnquire}
              />
            ))}
          </div>

          <div id="vehicle-enquiry" className="pt-6">
            <SectionHeader
              eyebrow={pick(uiText.sections.enquiryEyebrow)}
              title={
                isTamil
                  ? 'வாகன வாடகை மற்றும் இருப்பை விசாரிக்கவும்'
                  : 'Enquire About Vehicle Availability'
              }
            />
            <div className="max-w-3xl mx-auto">
              <TripEnquiryForm preselectedVehicle={enquireVehicle} />
            </div>
          </div>
        </div>
      </section>

      <VehicleModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicle(null)}
        onBookVehicle={handleEnquire}
      />
    </>
  );
}
