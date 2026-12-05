import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { initialVehicles } from '../data/vehicles';
import { initialPackages } from '../data/packages';
import { initialGalleryPhotos } from '../data/gallery';
import { initialOffers } from '../data/reviewsOffersFaq';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [packages, setPackages] = useState(initialPackages);
  const [galleryPhotos, setGalleryPhotos] = useState(initialGalleryPhotos);
  const [offers, setOffers] = useState(initialOffers);
  const [loadingRemote, setLoadingRemote] = useState(false);

  const refreshCatalog = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) return;
    setLoadingRemote(true);
    try {
      const [vehRes, pkgRes, photoRes, offerRes] = await Promise.all([
        supabase.from('vehicles').select('*').order('sort_order', { ascending: true }),
        supabase.from('tour_packages').select('*').order('sort_order', { ascending: true }),
        supabase.from('gallery_photos').select('*').order('created_at', { ascending: false }),
        supabase.from('special_offers').select('*').order('created_at', { ascending: false }),
      ]);

      if (vehRes.data && vehRes.data.length > 0) {
        setVehicles(
          vehRes.data.map((v) => ({
            id: v.id,
            name: v.name,
            nameTa: v.name_ta || v.name,
            category: { en: v.category_en, ta: v.category_ta || v.category_en },
            seating: { en: v.seating_en, ta: v.seating_ta || v.seating_en },
            acStatus: { en: v.ac_status_en, ta: v.ac_status_ta || v.ac_status_en },
            acConfirmed: Boolean(v.ac_confirmed),
            image: v.image_url,
            gallery: Array.isArray(v.gallery_urls) && v.gallery_urls.length > 0 ? v.gallery_urls : [v.image_url],
            description: { en: v.description_en, ta: v.description_ta || v.description_en },
            highlights: {
              en: Array.isArray(v.highlights_en) ? v.highlights_en : [],
              ta: Array.isArray(v.highlights_ta) ? v.highlights_ta : [],
            },
          }))
        );
      }

      if (pkgRes.data && pkgRes.data.length > 0) {
        setPackages(
          pkgRes.data.map((p) => ({
            id: p.id,
            category: p.category || 'tamilnadu-temples',
            destination: { en: p.destination_en, ta: p.destination_ta || p.destination_en },
            region: { en: p.region_en || 'South India', ta: p.region_ta || p.region_en || 'தென்னிந்தியா' },
            days: p.days,
            nights: p.nights,
            startingPrice: {
              en: p.starting_price_en || 'Custom Quote on Enquiry',
              ta: p.starting_price_ta || 'விசாரணையில் கட்டண விவரம்',
            },
            image: p.image_url,
            description: { en: p.description_en, ta: p.description_ta || p.description_en },
            highlights: {
              en: Array.isArray(p.highlights_en) ? p.highlights_en : [],
              ta: Array.isArray(p.highlights_ta) ? p.highlights_ta : [],
            },
          }))
        );
      }

      if (photoRes.data && photoRes.data.length > 0) {
        setGalleryPhotos(
          photoRes.data.map((ph) => ({
            id: ph.id,
            category: ph.category,
            title: { en: ph.title_en, ta: ph.title_ta || ph.title_en },
            image: ph.image_url,
          }))
        );
      }

      if (offerRes.data && offerRes.data.length > 0) {
        setOffers(
          offerRes.data.map((of) => ({
            id: of.id,
            badge: { en: of.badge_en || 'Special Offer', ta: of.badge_ta || 'சிறப்பு சலுகை' },
            title: { en: of.title_en, ta: of.title_ta || of.title_en },
            description: { en: of.description_en, ta: of.description_ta || of.description_en },
            validity: { en: of.validity_en || 'Enquire for Details', ta: of.validity_ta || 'விவரங்களுக்கு விசாரிக்கவும்' },
            image: of.image_url || '/images/destinations/thanjavur.jpg',
          }))
        );
      }
    } catch {
      // Keep local fallback content gracefully if Supabase tables are not yet initialized
    } finally {
      setLoadingRemote(false);
    }
  }, []);

  useEffect(() => {
    refreshCatalog();
  }, [refreshCatalog]);

  return (
    <DataContext.Provider
      value={{
        vehicles,
        packages,
        galleryPhotos,
        offers,
        loadingRemote,
        refreshCatalog,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useSiteData() {
  const ctx = useContext(DataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within a DataProvider');
  }
  return ctx;
}
