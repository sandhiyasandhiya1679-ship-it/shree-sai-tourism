import { useLanguage } from '../context/LanguageContext';
import { useSiteData } from '../context/DataContext';
import { uiText } from '../data/translations';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';
import SectionHeader from '../components/SectionHeader';
import { PhotoGalleryBlock } from '../components/GalleryComponents';

export default function GalleryPage() {
  const { pick, isTamil } = useLanguage();
  const { galleryPhotos } = useSiteData();

  return (
    <>
      <SeoHead
        title="Photo Gallery | Shree Sai Tourism – Thiruvarur"
        description="Explore vehicle photos, Tamil Nadu and South India tourist destinations, customer trips, and travel memories from Shree Sai Tourism."
      />

      <PageBanner
        eyebrow={pick(uiText.sections.galleryEyebrow)}
        title={pick(uiText.sections.galleryTitle)}
        subtitle={
          isTamil
            ? 'எங்கள் வாகனங்கள், சுற்றுலாத் தலங்கள், பயண அனுபவங்கள் மற்றும் பயண நினைவுகளின் தொகுப்பு.'
            : 'Browse photos by Vehicles, Tourist Destinations, Customer Trips, and Travel Memories.'
        }
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow={isTamil ? 'புகைப்படத் தொகுப்பு' : 'Photo Gallery'}
            title={isTamil ? 'வகை வாரியான புகைப்படங்கள்' : 'Explore Our Visual Collection'}
          />
          <PhotoGalleryBlock photos={galleryPhotos} showFilters />
        </div>
      </section>
    </>
  );
}
