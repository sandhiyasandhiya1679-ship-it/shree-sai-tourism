import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Database,
  Lock,
  LogOut,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { useSiteData } from '../context/DataContext';
import SeoHead from '../components/SeoHead';
import PageBanner from '../components/PageBanner';

const tabs = [
  { id: 'enquiries', label: 'Customer Enquiries' },
  { id: 'vehicles', label: 'Vehicles' },
  { id: 'packages', label: 'Tour Packages' },
  { id: 'photos', label: 'Photo Gallery' },
  { id: 'offers', label: 'Special Offers' },
];

export default function AdminPage() {
  const { refreshCatalog } = useSiteData();
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authError, setAuthError] = useState('');

  const [activeTab, setActiveTab] = useState('enquiries');
  const [rows, setRows] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');
  const [loadingRows, setLoadingRows] = useState(false);

  // Simple create forms for key admin sections
  const [newOffer, setNewOffer] = useState({
    badge_en: 'Special Offer',
    title_en: '',
    description_en: '',
    validity_en: 'Enquire for Details',
    image_url: '/images/destinations/thanjavur.jpg',
  });
  const [newPhoto, setNewPhoto] = useState({
    category: 'vehicles',
    title_en: '',
    image_url: '',
  });

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthLoading(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const tableForTab = (tab) => {
    switch (tab) {
      case 'enquiries':
        return 'enquiries';
      case 'vehicles':
        return 'vehicles';
      case 'packages':
        return 'tour_packages';
      case 'photos':
        return 'gallery_photos';
      case 'offers':
        return 'special_offers';
      default:
        return 'enquiries';
    }
  };

  const fetchTabRows = async (tab = activeTab) => {
    if (!supabase || !session) return;
    setLoadingRows(true);
    setStatusMsg('');
    const table = tableForTab(tab);
    const { data, error } = await supabase
      .from(table)
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      setStatusMsg(`Unable to load ${table}: ${error.message}`);
      setRows([]);
    } else {
      setRows(data || []);
    }
    setLoadingRows(false);
  };

  useEffect(() => {
    if (session) {
      fetchTabRows(activeTab);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [session, activeTab]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setAuthError(error.message);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setSession(null);
  };

  const handleDelete = async (id) => {
    const table = tableForTab(activeTab);
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (!error) {
      setRows((prev) => prev.filter((r) => r.id !== id));
      refreshCatalog();
    }
  };

  const handleUpdateEnquiryStatus = async (id, nextStatus) => {
    const { error } = await supabase
      .from('enquiries')
      .update({ status: nextStatus })
      .eq('id', id);
    if (!error) {
      setRows((prev) => prev.map((r) => (r.id === id ? { ...r, status: nextStatus } : r)));
    }
  };

  const handleAddOffer = async (e) => {
    e.preventDefault();
    if (!newOffer.title_en.trim()) return;
    const { error } = await supabase.from('special_offers').insert([newOffer]);
    if (!error) {
      setNewOffer({
        badge_en: 'Special Offer',
        title_en: '',
        description_en: '',
        validity_en: 'Enquire for Details',
        image_url: '/images/destinations/thanjavur.jpg',
      });
      fetchTabRows('offers');
      refreshCatalog();
    }
  };

  const handleAddPhoto = async (e) => {
    e.preventDefault();
    if (!newPhoto.title_en.trim() || !newPhoto.image_url.trim()) return;
    const { error } = await supabase.from('gallery_photos').insert([newPhoto]);
    if (!error) {
      setNewPhoto({ category: 'vehicles', title_en: '', image_url: '' });
      fetchTabRows('photos');
      refreshCatalog();
    }
  };

  return (
    <>
      <SeoHead
        title="Admin Management | Shree Sai Tourism"
        description="Authorized administration portal for Shree Sai Tourism."
      />

      <PageBanner
        eyebrow="Administration"
        title="Shree Sai Tourism Management Portal"
        subtitle="Protected area for authorized business administrators only."
      />

      <section className="py-16 bg-[#F5F6F8] min-h-[60vh]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isSupabaseConfigured ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 luxury-shadow space-y-5 max-w-3xl mx-auto">
              <div className="flex items-center gap-3 text-[#0B192C]">
                <Database className="w-7 h-7 text-[#D4AF37]" />
                <h2 className="text-xl font-bold">Supabase Not Configured Yet</h2>
              </div>
              <p className="text-sm text-[#526077] leading-relaxed">
                The public website is running smoothly using editable local data files in{' '}
                <code className="px-1.5 py-0.5 rounded bg-slate-100 text-[#0B192C]">src/data/</code>, and enquiries are formatted directly for WhatsApp. To enable live database storage and authenticated Admin management:
              </p>
              <ol className="list-decimal list-inside space-y-2 text-sm text-[#172033]">
                <li>Create a free project on Supabase.</li>
                <li>
                  Run the SQL file{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100">supabase/schema.sql</code> in the Supabase SQL Editor.
                </li>
                <li>Create an admin user inside Supabase Authentication → Users.</li>
                <li>
                  Add <code className="px-1.5 py-0.5 rounded bg-slate-100">VITE_SUPABASE_URL</code> and{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100">VITE_SUPABASE_ANON_KEY</code> to your local{' '}
                  <code className="px-1.5 py-0.5 rounded bg-slate-100">.env</code> and Vercel Environment Variables (never use the service_role key in frontend code).
                </li>
              </ol>
            </div>
          ) : authLoading ? (
            <div className="text-center py-12 text-sm text-[#526077]">Checking authentication...</div>
          ) : !session ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-8 luxury-shadow max-w-md mx-auto space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0B192C] text-[#D4AF37] flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0B192C]">Admin Sign In</h2>
                  <p className="text-xs text-[#526077]">Authorized administrators only</p>
                </div>
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0B192C] mb-1">Email</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0B192C] mb-1">Password</label>
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
                {authError && <p className="text-xs text-red-600">{authError}</p>}
                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-[#0B192C] text-[#D4AF37] font-semibold text-sm cursor-pointer"
                >
                  Sign In to Dashboard
                </button>
              </form>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="text-xs text-[#526077]">Signed in as</p>
                  <p className="text-sm font-bold text-[#0B192C]">{session.user.email}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => fetchTabRows(activeTab)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-semibold cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B192C] text-white text-xs font-semibold cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5 text-[#D4AF37]" />
                    Sign Out
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${
                      activeTab === tab.id
                        ? 'bg-[#0B192C] text-[#D4AF37]'
                        : 'bg-white text-[#172033] border border-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {statusMsg && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  {statusMsg}
                </div>
              )}

              {/* Quick add forms for Offers, Photos, Videos */}
              {activeTab === 'offers' && (
                <form
                  onSubmit={handleAddOffer}
                  className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-4 gap-3"
                >
                  <input
                    placeholder="Offer title"
                    value={newOffer.title_en}
                    onChange={(e) => setNewOffer({ ...newOffer, title_en: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                  <input
                    placeholder="Description"
                    value={newOffer.description_en}
                    onChange={(e) => setNewOffer({ ...newOffer, description_en: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                  <input
                    placeholder="Validity note"
                    value={newOffer.validity_en}
                    onChange={(e) => setNewOffer({ ...newOffer, validity_en: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B192C] text-[#D4AF37] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Offer
                  </button>
                </form>
              )}

              {activeTab === 'photos' && (
                <form
                  onSubmit={handleAddPhoto}
                  className="bg-white rounded-2xl border border-slate-200 p-5 grid grid-cols-1 sm:grid-cols-4 gap-3"
                >
                  <select
                    value={newPhoto.category}
                    onChange={(e) => setNewPhoto({ ...newPhoto, category: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  >
                    <option value="vehicles">Vehicles</option>
                    <option value="destinations">Tourist Destinations</option>
                    <option value="trips">Customer Trips</option>
                    <option value="memories">Travel Memories</option>
                  </select>
                  <input
                    placeholder="Photo title"
                    value={newPhoto.title_en}
                    onChange={(e) => setNewPhoto({ ...newPhoto, title_en: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                  <input
                    placeholder="Image URL (Supabase Storage or /images/...)"
                    value={newPhoto.image_url}
                    onChange={(e) => setNewPhoto({ ...newPhoto, image_url: e.target.value })}
                    className="px-3 py-2 rounded-lg border border-slate-300 text-xs"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B192C] text-[#D4AF37] text-xs font-semibold cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Add Photo
                  </button>
                </form>
              )}

              <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                {loadingRows ? (
                  <p className="p-6 text-sm text-[#526077]">Loading records...</p>
                ) : rows.length === 0 ? (
                  <p className="p-6 text-sm text-[#526077]">
                    No database rows found yet in {tableForTab(activeTab)}.
                  </p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {rows.map((row) => (
                      <div
                        key={row.id}
                        className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                      >
                        <div className="space-y-1">
                          <p className="font-bold text-[#0B192C] text-sm">
                            {row.customer_name || row.name || row.destination_en || row.title_en}
                          </p>
                          <p className="text-[#526077]">
                            {row.mobile_number
                              ? `${row.mobile_number} • ${row.pickup_location} → ${row.destination} (${row.travel_date}, ${row.passengers} pax)`
                              : row.description_en || row.category || row.video_url || row.image_url}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {activeTab === 'enquiries' && (
                            <button
                              type="button"
                              onClick={() =>
                                handleUpdateEnquiryStatus(
                                  row.id,
                                  row.status === 'confirmed' ? 'pending' : 'confirmed'
                                )
                              }
                              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                                row.status === 'confirmed'
                                  ? 'bg-emerald-50 text-emerald-700'
                                  : 'bg-amber-50 text-amber-800'
                              }`}
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {row.status || 'pending'}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDelete(row.id)}
                            className="p-2 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                            aria-label="Delete record"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
