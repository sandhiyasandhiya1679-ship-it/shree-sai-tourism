import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/DataContext';
import { packageCategories } from '../data/packages';
import { uiText } from '../data/translations';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import PackageCard, { PackageModal } from '../components/PackageCard';
import SectionHeader from '../components/SectionHeader';
import TripEnquiryForm from '../components/TripEnquiryForm';

export default function PackagesPage() {
  const { pick, isTamil } = useLanguage();
  const { packages } = useSiteData();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [enquireDest, setEnquireDest] = useState('');

  const filteredPackages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return packages.filter((pkg) => {
      const matchesCategory =
        selectedCategory === 'all' || pkg.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const hay = [
        pkg.destination.en,
        pkg.destination.ta,
        pkg.region.en,
        pkg.region.ta,
        pkg.description.en,
        pkg.description.ta,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(query);
    });
  }, [packages, selectedCategory, searchQuery]);

  const handleEnquire = (dest) => {
    setEnquireDest(dest);
    const el = document.getElementById('package-enquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <SeoHead
        title="34+ South India Tour Packages | Shree Sai Tourism – Thiruvarur"
        description="Explore 34+ customizable South India tour packages from Thiruvarur: Tamil Nadu temples, Ooty, Kodaikanal, Kerala backwaters, Munnar, Mysore, Coorg, Hampi, Tirupati & Puducherry."
      />

      <PageBanner
        eyebrow={pick(uiText.sections.packagesEyebrow)}
        title={pick(uiText.sections.packagesTitle)}
        subtitle={
          isTamil
            ? `${packages.length} தென்னிந்திய சுற்றுலா தொகுப்புகள் — உங்கள் பயணத் தேதிகள், நபர்கள் எண்ணிக்கை மற்றும் வாகனத் தேவைக்கேற்ப முழுமையாக மாற்றியமைக்கப்படும்.`
            : `Browse ${packages.length} customizable South India tour itineraries across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, Telangana, and Puducherry.`
        }
      />

      <section className="py-16 bg-[#F5F6F8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Search & Region Filters */}
          <div className="space-y-5">
            <div className="max-w-xl mx-auto relative">
              <Search className="w-4 h-4 text-[#526077] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  isTamil
                    ? 'இடம் அல்லது சுற்றுலாவைத் தேடுங்கள் (எ.கா. ஊட்டி, மூணாறு, திருப்பதி)...'
                    : 'Search destination or trip (e.g. Ooty, Munnar, Tirupati, Mysore)...'
                }
                className="w-full pl-11 pr-10 py-3 rounded-xl bg-white border border-slate-200 focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 outline-none text-sm shadow-xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-slate-400 hover:text-[#0B192C] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2">
              {packageCategories.map((cat) => {
                const count =
                  cat.id === 'all'
                    ? packages.length
                    : packages.filter((p) => p.category === cat.id).length;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-[#0B192C] text-[#D4AF37] shadow-sm'
                        : 'bg-white text-[#172033] border border-slate-200 hover:border-[#D4AF37]'
                    }`}
                  >
                    {pick(cat.label)} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {filteredPackages.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center space-y-3">
              <p className="text-base font-semibold text-[#0B192C]">
                {isTamil
                  ? 'உங்கள் தேடலுக்குப் பொருந்தும் தொகுப்புகள் இல்லை.'
                  : 'No packages matched your filter.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory('all');
                  setSearchQuery('');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#0B192C] text-[#D4AF37] text-xs font-semibold cursor-pointer"
              >
                {isTamil ? 'அனைத்து தொகுப்புகளையும் காட்டு' : 'Show All Packages'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPackages.map((pkg) => (
                <PackageCard
                  key={pkg.id}
                  pkg={pkg}
                  onViewDetails={setSelectedPackage}
                  onEnquire={handleEnquire}
                />
              ))}
            </div>
          )}

          <div id="package-enquiry" className="pt-4">
            <SectionHeader
              eyebrow={pick(uiText.sections.enquiryEyebrow)}
              title={
                isTamil
                  ? 'தொகுப்பு விவரங்கள் மற்றும் கட்டணத்திற்கு விசாரிக்கவும்'
                  : 'Request a Customized Package Quote'
              }
            />
            <div className="max-w-3xl mx-auto">
              <TripEnquiryForm preselectedDestination={enquireDest} />
            </div>
          </div>
        </div>
      </section>

      <PackageModal
        pkg={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onBookPackage={handleEnquire}
      />
    </>
  );
}
