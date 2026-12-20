import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  Info,
  Landmark,
  Layers,
  LayoutDashboard,
  Map as MapIcon,
  MapPin,
  Pencil,
  Plus,
  PlusCircle,
  RotateCcw,
  Save,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { useAtlas } from '../context/AtlasContext';
import { ATLAS_IMAGES, ATLAS_STATES, STATES_BY_SLUG } from '../data/atlasData';
import type { DestinationEntry } from '../data/destinationsData';
import { BrandCompass } from '../components/KolamElements';
import { SafeImage } from '../components/SafeImage';
import { BackButton } from '../components/BackButton';

const IMAGE_PRESETS = [
  { label: 'Hampi', url: ATLAS_IMAGES.hampi },
  { label: 'Taj', url: ATLAS_IMAGES.taj },
  { label: 'Madurai', url: ATLAS_IMAGES.meenakshi },
  { label: 'Kerala', url: ATLAS_IMAGES.kerala },
  { label: 'Rajasthan', url: ATLAS_IMAGES.jharokha },
  { label: 'Ladakh', url: ATLAS_IMAGES.ladakh },
  { label: 'Goa', url: ATLAS_IMAGES.goa },
  { label: 'Punjab', url: ATLAS_IMAGES.punjab },
  { label: 'Maharashtra', url: ATLAS_IMAGES.maharashtra },
  { label: 'Meghalaya', url: ATLAS_IMAGES.meghalaya },
  { label: 'West Bengal', url: ATLAS_IMAGES.westBengal },
  { label: 'Gujarat', url: ATLAS_IMAGES.gujarat },
];

interface FormState {
  name: string;
  state: string;
  city: string;
  category: string;
  description: string;
  image: string;
  bestTime: string;
  map: string;
}

function emptyForm(defaultCategory: string): FormState {
  return {
    name: '',
    state: '',
    city: '',
    category: defaultCategory,
    description: '',
    image: '',
    bestTime: '',
    map: '',
  };
}

function toSlug(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function AdminDashboardPage() {
  const {
    navigate,
    destinations,
    categories,
    addDestination,
    updateDestination,
    deleteDestination,
    addCategory,
    deleteCategory,
    resetAdminData,
  } = useAtlas();

  const [activeNav, setActiveNav] = useState<'overview' | 'destinations' | 'add' | 'categories'>(
    'overview'
  );
  const [tableQuery, setTableQuery] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(() =>
    emptyForm(categories[0]?.name || 'Heritage')
  );
  const [newCategoryName, setNewCategoryName] = useState('');
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 3000);
  };

  const scrollTo = (id: string, key: typeof activeNav) => {
    setActiveNav(key);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const filteredDestinations = useMemo(() => {
    const q = tableQuery.trim().toLowerCase();
    if (!q) return destinations;
    return destinations.filter(
      (d) =>
        d.name.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.city.toLowerCase().includes(q) ||
        d.category.toLowerCase().includes(q)
    );
  }, [destinations, tableQuery]);

  const badgeClassForCategory = (catName: string) => {
    const match = categories.find((c) => c.name.toLowerCase() === catName.toLowerCase());
    return match?.badgeClass || 'bg-violet-soft text-on-violet-soft';
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(emptyForm(categories[0]?.name || 'Heritage'));
  };

  const startEdit = (entry: DestinationEntry) => {
    setEditingId(entry.id);
    setForm({
      name: entry.name,
      state: entry.state,
      city: entry.city,
      category: entry.category,
      description: entry.description,
      image: entry.image,
      bestTime: entry.bestTime,
      map: entry.map,
    });
    scrollTo('add-destination', 'add');
  };

  const handleSaveDestination = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const state = form.state.trim();
    const city = form.city.trim();
    const description = form.description.trim();
    const bestTime = form.bestTime.trim();
    if (!name || !state || !city || !description || !bestTime) return;

    const matchedState = ATLAS_STATES.find(
      (s) => s.name.toLowerCase() === state.toLowerCase()
    );
    const stateSlug = matchedState?.slug || toSlug(state) || 'tamil-nadu';
    const image = form.image.trim() || ATLAS_IMAGES.hampi;
    const map =
      form.map.trim() ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name} ${state}`)}`;
    const route =
      name.toLowerCase().includes('hampi')
        ? '/destination/hampi'
        : STATES_BY_SLUG[stateSlug]
          ? `/state/${stateSlug}`
          : '/explore';

    const existing = editingId ? destinations.find((d) => d.id === editingId) : undefined;
    const payload: Omit<DestinationEntry, 'id'> = {
      name,
      state: matchedState?.name || state,
      stateSlug,
      city,
      category: form.category || categories[0]?.name || 'Heritage',
      description,
      image,
      bestTime,
      map,
      tags: existing?.tags,
      route,
    };

    if (editingId) {
      updateDestination(editingId, payload);
      showToast(`Updated "${name}"`);
    } else {
      addDestination(payload);
      showToast(`Added "${name}" to the atlas`);
    }
    resetForm();
  };

  const handleConfirmDelete = (entry: DestinationEntry) => {
    deleteDestination(entry.id);
    if (editingId === entry.id) resetForm();
    setPendingDeleteId(null);
    showToast(`Removed "${entry.name}"`);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newCategoryName.trim();
    if (!trimmed) return;
    if (categories.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) {
      showToast(`Category "${trimmed}" already exists`);
      return;
    }
    addCategory(trimmed);
    setNewCategoryName('');
    showToast(`Added category "${trimmed}"`);
  };

  const handleResetAll = () => {
    resetAdminData();
    resetForm();
    setTableQuery('');
    setPendingDeleteId(null);
    showToast('Restored default atlas entries');
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-warm-cream text-on-warm-cream">
      {/* Midnight Sidebar */}
      <aside className="w-full lg:w-64 lg:sticky lg:top-0 lg:h-screen shrink-0 bg-midnight text-on-midnight flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-apricot/20">
        <div className="p-6 flex flex-col gap-7">
          {/* Brand */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-apricot rounded-sm"
          >
            <BrandCompass className="w-7 h-7 text-apricot transition-transform duration-200 group-hover:rotate-45 shrink-0" />
            <div className="flex flex-col">
              <span className="font-display text-[21px] font-semibold leading-6 text-warm-cream">
                TravelBharat
              </span>
              <span className="font-label text-[11px] font-semibold uppercase tracking-[0.8px] text-apricot">
                Editorial Admin
              </span>
            </div>
          </button>

          {/* Navigation */}
          <nav aria-label="Admin navigation" className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => scrollTo('overview', 'overview')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-md font-label text-[14px] font-semibold transition-colors cursor-pointer text-left ${
                activeNav === 'overview'
                  ? 'bg-warm-cream/15 text-warm-cream border-l-2 border-apricot'
                  : 'text-cream-soft hover:bg-warm-cream/10 hover:text-warm-cream'
              }`}
            >
              <LayoutDashboard
                className={`w-[18px] h-[18px] shrink-0 ${activeNav === 'overview' ? 'text-apricot' : ''}`}
                aria-hidden="true"
              />
              <span>Overview</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('destinations-table', 'destinations')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-md font-label text-[14px] font-semibold transition-colors cursor-pointer text-left ${
                activeNav === 'destinations'
                  ? 'bg-warm-cream/15 text-warm-cream border-l-2 border-apricot'
                  : 'text-cream-soft hover:bg-warm-cream/10 hover:text-warm-cream'
              }`}
            >
              <MapPin
                className={`w-[18px] h-[18px] shrink-0 ${activeNav === 'destinations' ? 'text-apricot' : ''}`}
                aria-hidden="true"
              />
              <span>Destinations</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('add-destination', 'add')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-md font-label text-[14px] font-semibold transition-colors cursor-pointer text-left ${
                activeNav === 'add'
                  ? 'bg-warm-cream/15 text-warm-cream border-l-2 border-apricot'
                  : 'text-cream-soft hover:bg-warm-cream/10 hover:text-warm-cream'
              }`}
            >
              <PlusCircle
                className={`w-[18px] h-[18px] shrink-0 ${activeNav === 'add' ? 'text-apricot' : ''}`}
                aria-hidden="true"
              />
              <span>Add Destination</span>
            </button>

            <button
              type="button"
              onClick={() => scrollTo('categories-panel', 'categories')}
              className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-md font-label text-[14px] font-semibold transition-colors cursor-pointer text-left ${
                activeNav === 'categories'
                  ? 'bg-warm-cream/15 text-warm-cream border-l-2 border-apricot'
                  : 'text-cream-soft hover:bg-warm-cream/10 hover:text-warm-cream'
              }`}
            >
              <Layers
                className={`w-[18px] h-[18px] shrink-0 ${activeNav === 'categories' ? 'text-apricot' : ''}`}
                aria-hidden="true"
              />
              <span>Categories</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/explore')}
              className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-md text-cream-soft hover:bg-warm-cream/10 hover:text-warm-cream font-label text-[14px] font-semibold transition-colors cursor-pointer text-left"
            >
              <MapIcon className="w-[18px] h-[18px] shrink-0" aria-hidden="true" />
              <span>Atlas Directory</span>
            </button>
          </nav>
        </div>

        <div className="p-6 border-t border-warm-cream/15 flex flex-row lg:flex-col items-center lg:items-start justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-1.5 font-label text-[14px] font-semibold text-apricot hover:text-coral transition-colors cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
            <span>View Live Atlas</span>
          </button>

          <button
            type="button"
            onClick={handleResetAll}
            className="inline-flex items-center gap-1.5 font-body text-[13px] text-cream-soft hover:text-coral transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Defaults</span>
          </button>

          <p className="hidden lg:block font-body text-[13px] text-cream-soft/80">
            Local State Only
          </p>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Prototype Banner */}
        <div
          role="note"
          className="w-full bg-apricot-soft text-on-apricot-soft border-b border-cream-border px-5 md:px-8 py-2.5 flex items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <Info className="w-[17px] h-[17px] shrink-0" aria-hidden="true" />
            <p className="font-label text-[13px] md:text-[14px] font-semibold">
              Frontend prototype, no authentication.
            </p>
          </div>
          <span className="font-body text-[13px] text-on-apricot-soft hidden sm:inline">
            Changes persist locally in your browser
          </span>
        </div>

        <main
          id="overview"
          className="flex-1 p-5 md:p-8 lg:p-10 flex flex-col gap-8 max-w-7xl w-full mx-auto"
        >
          {/* Page Header */}
          <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <BackButton fallbackTo="/" />
              <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-violet">
                Content Management
              </span>
              <h1 className="font-display text-[30px] md:text-[36px] font-semibold leading-[1.2] tracking-[-0.4px] text-midnight">
                Atlas Dashboard
              </h1>
            </div>
            <button
              type="button"
              onClick={() => {
                resetForm();
                scrollTo('add-destination', 'add');
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-coral text-on-coral font-label text-[14px] font-semibold hover:bg-apricot transition-colors cursor-pointer self-start sm:self-auto"
            >
              <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Add Destination</span>
            </button>
          </header>

          {/* Stat Cards */}
          <section aria-label="Atlas statistics" className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-cream-soft border border-cream-border p-6 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-midnight-muted">
                  Total States
                </span>
                <span className="font-display text-[44px] font-bold leading-[48px] text-midnight tabular-nums">
                  {ATLAS_STATES.length}
                </span>
                <span className="font-body text-[13px] text-midnight-muted">
                  28 States · 8 Union Territories
                </span>
              </div>
              <div className="w-12 h-12 rounded-full bg-violet-soft text-on-violet-soft flex items-center justify-center shrink-0">
                <MapIcon className="w-6 h-6" strokeWidth={1.7} aria-hidden="true" />
              </div>
            </div>

            <div className="rounded-2xl bg-cream-soft border border-cream-border p-6 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-midnight-muted">
                  Total Destinations
                </span>
                <span className="font-display text-[44px] font-bold leading-[48px] text-midnight tabular-nums">
                  {destinations.length}
                </span>
                <span className="font-body text-[13px] text-midnight-muted">
                  Published editorial guides
                </span>
              </div>
              <div className="w-12 h-12 rounded-full bg-apricot-soft text-on-apricot-soft flex items-center justify-center shrink-0">
                <Landmark className="w-6 h-6" strokeWidth={1.7} aria-hidden="true" />
              </div>
            </div>

            <div className="rounded-2xl bg-cream-soft border border-cream-border p-6 flex items-center justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-midnight-muted">
                  Categories
                </span>
                <span className="font-display text-[44px] font-bold leading-[48px] text-midnight tabular-nums">
                  {categories.length}
                </span>
                <span className="font-body text-[13px] text-midnight-muted">
                  Active experience themes
                </span>
              </div>
              <div className="w-12 h-12 rounded-full bg-raspberry-soft text-on-raspberry-soft flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6" strokeWidth={1.7} aria-hidden="true" />
              </div>
            </div>
          </section>

          {/* Destination Management Table */}
          <section
            id="destinations-table"
            className="rounded-2xl bg-warm-cream border border-cream-border overflow-hidden shadow-sm"
          >
            <div className="p-6 border-b border-cream-border bg-cream-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-[22px] font-semibold text-midnight">
                  Destination Management
                </h2>
                <p className="font-body text-[14px] text-midnight-muted">
                  Edit or remove published entries across India.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 text-midnight-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={tableQuery}
                  onChange={(e) => setTableQuery(e.target.value)}
                  placeholder="Filter destinations..."
                  aria-label="Filter destinations"
                  className="w-full pl-10 pr-4 py-2 rounded-full bg-warm-cream border border-cream-border font-body text-[14px] text-midnight placeholder:text-midnight-muted focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-cream-border bg-cream-soft/60">
                    <th className="py-3.5 px-6 font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-midnight-muted">
                      Destination
                    </th>
                    <th className="py-3.5 px-6 font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-midnight-muted">
                      State
                    </th>
                    <th className="py-3.5 px-6 font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-midnight-muted">
                      Category
                    </th>
                    <th className="py-3.5 px-6 font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-midnight-muted">
                      Best Time
                    </th>
                    <th className="py-3.5 px-6 font-label text-[12px] font-semibold uppercase tracking-[0.8px] text-midnight-muted text-right">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-cream-border">
                  {filteredDestinations.length === 0 ? (
                    <tr>
                      <td
                        colSpan={5}
                        className="py-10 px-6 text-center font-body text-[14px] text-midnight-muted"
                      >
                        No destinations match your filter.
                      </td>
                    </tr>
                  ) : (
                    filteredDestinations.map((dest) => {
                      const isConfirming = pendingDeleteId === dest.id;
                      return (
                        <tr
                          key={dest.id}
                          className="hover:bg-cream-soft/50 transition-colors"
                        >
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-3.5 min-w-[200px]">
                              <SafeImage
                                src={dest.image}
                                alt={dest.name}
                                className="w-12 h-10 rounded-md object-cover border border-cream-border shrink-0"
                                fallbackTitle={dest.name}
                              />
                              <div className="min-w-0">
                                <div className="font-body text-[14px] font-semibold text-midnight truncate">
                                  {dest.name}
                                </div>
                                <div className="font-body text-[13px] text-midnight-muted truncate">
                                  {dest.city}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="py-4 px-6 font-body text-[14px] text-midnight whitespace-nowrap">
                            {dest.state}
                          </td>
                          <td className="py-4 px-6 whitespace-nowrap">
                            <span
                              className={`inline-block px-3 py-1 rounded-full font-label text-[12px] font-semibold ${badgeClassForCategory(dest.category)}`}
                            >
                              {dest.category}
                            </span>
                          </td>
                          <td className="py-4 px-6 font-body text-[14px] text-midnight-muted whitespace-nowrap tabular-nums">
                            {dest.bestTime}
                          </td>
                          <td className="py-4 px-6 text-right whitespace-nowrap">
                            <div className="inline-flex items-center justify-end gap-2">
                              <button
                                type="button"
                                onClick={() => startEdit(dest)}
                                aria-label={`Edit ${dest.name}`}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-cream-border bg-warm-cream text-midnight font-label text-[12px] font-semibold hover:border-coral hover:text-coral transition-colors cursor-pointer"
                              >
                                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>Edit</span>
                              </button>

                              {isConfirming ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => handleConfirmDelete(dest)}
                                    className="px-3 py-1.5 rounded-full bg-raspberry text-warm-cream font-label text-[12px] font-semibold hover:opacity-90 transition-opacity cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPendingDeleteId(null)}
                                    aria-label="Cancel delete"
                                    className="p-1.5 rounded-full border border-cream-border bg-warm-cream text-midnight hover:border-midnight transition-colors cursor-pointer"
                                  >
                                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setPendingDeleteId(dest.id)}
                                  aria-label={`Delete ${dest.name}`}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-cream-border bg-warm-cream text-raspberry hover:bg-raspberry-soft hover:border-raspberry transition-colors font-label text-[12px] font-semibold cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>Delete</span>
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Lower Split: Add/Edit Destination Form + Category Management Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start pb-10">
            {/* Add / Edit Destination Form */}
            <section
              id="add-destination"
              className="lg:col-span-8 rounded-2xl bg-cream-soft border border-cream-border p-6 md:p-8 flex flex-col gap-6"
            >
              <div className="flex items-start justify-between gap-4 border-b border-cream-border pb-4">
                <div>
                  <h2 className="font-display text-[22px] font-semibold text-midnight">
                    {editingId ? 'Edit Destination' : 'Add Destination'}
                  </h2>
                  <p className="font-body text-[14px] text-midnight-muted">
                    {editingId
                      ? 'Update the selected destination and save changes.'
                      : 'Create a new editorial entry or load one from the table to edit.'}
                  </p>
                </div>
                {editingId && (
                  <button
                    type="button"
                    onClick={resetForm}
                    className="font-label text-[13px] font-semibold text-violet hover:text-coral transition-colors cursor-pointer shrink-0"
                  >
                    Cancel Edit
                  </button>
                )}
              </div>

              <form
                onSubmit={handleSaveDestination}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="field-name"
                    className="font-label text-[12px] font-semibold text-midnight"
                  >
                    Destination Name
                  </label>
                  <input
                    id="field-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="e.g. Khajuraho Temples"
                    className="px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="field-state"
                    className="font-label text-[12px] font-semibold text-midnight"
                  >
                    State / Union Territory
                  </label>
                  <input
                    id="field-state"
                    type="text"
                    list="atlas-states-list"
                    required
                    value={form.state}
                    onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))}
                    placeholder="e.g. Karnataka"
                    className="px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  />
                  <datalist id="atlas-states-list">
                    {ATLAS_STATES.map((s) => (
                      <option key={s.slug} value={s.name} />
                    ))}
                  </datalist>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="field-city"
                    className="font-label text-[12px] font-semibold text-midnight"
                  >
                    City / District
                  </label>
                  <input
                    id="field-city"
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))}
                    placeholder="e.g. Vijayanagara"
                    className="px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="field-category"
                    className="font-label text-[12px] font-semibold text-midnight"
                  >
                    Category
                  </label>
                  <select
                    id="field-category"
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  >
                    {categories.map((cat) => (
                      <option key={cat.name} value={cat.name}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label
                    htmlFor="field-description"
                    className="font-label text-[12px] font-semibold text-midnight"
                  >
                    Description
                  </label>
                  <textarea
                    id="field-description"
                    rows={3}
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, description: e.target.value }))
                    }
                    placeholder="Concise editorial summary for the atlas card..."
                    className="px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="field-image"
                    className="font-label text-[12px] font-semibold text-midnight"
                  >
                    Image URL
                  </label>
                  <input
                    id="field-image"
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm((f) => ({ ...f, image: e.target.value }))}
                    placeholder="/src/assets/images/..."
                    className="px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  />
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {IMAGE_PRESETS.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setForm((f) => ({ ...f, image: preset.url }))}
                        className="px-2.5 py-0.5 rounded-full border border-cream-border bg-warm-cream font-label text-[11px] font-semibold text-midnight-muted hover:border-coral hover:text-coral transition-colors cursor-pointer"
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="field-best-time"
                    className="font-label text-[12px] font-semibold text-midnight"
                  >
                    Best Time to Visit
                  </label>
                  <input
                    id="field-best-time"
                    type="text"
                    required
                    value={form.bestTime}
                    onChange={(e) => setForm((f) => ({ ...f, bestTime: e.target.value }))}
                    placeholder="e.g. Oct – Feb"
                    className="px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-col gap-1.5">
                  <label
                    htmlFor="field-map"
                    className="font-label text-[12px] font-semibold text-midnight"
                  >
                    Google Maps Link
                  </label>
                  <input
                    id="field-map"
                    type="url"
                    value={form.map}
                    onChange={(e) => setForm((f) => ({ ...f, map: e.target.value }))}
                    placeholder="https://www.google.com/maps/search/?api=1&query=..."
                    className="px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  />
                </div>

                <div className="sm:col-span-2 flex flex-wrap items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-6 py-2.5 rounded-full border border-cream-border bg-warm-cream text-midnight font-label text-[14px] font-semibold hover:border-midnight transition-colors cursor-pointer"
                  >
                    Clear Form
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-2.5 rounded-full bg-coral text-on-coral font-label text-[14px] font-semibold hover:bg-apricot transition-colors cursor-pointer"
                  >
                    <Save className="w-[17px] h-[17px]" aria-hidden="true" />
                    <span>{editingId ? 'Update Destination' : 'Save Destination'}</span>
                  </button>
                </div>
              </form>
            </section>

            {/* Category Management Panel */}
            <section
              id="categories-panel"
              className="lg:col-span-4 rounded-2xl bg-cream-soft border border-cream-border p-6 md:p-8 flex flex-col gap-6"
            >
              <div className="border-b border-cream-border pb-4">
                <h2 className="font-display text-[22px] font-semibold text-midnight">
                  Category Management
                </h2>
                <p className="font-body text-[14px] text-midnight-muted">
                  Organize experience themes shown on the atlas.
                </p>
              </div>

              <ul className="flex flex-col gap-2.5">
                {categories.map((cat) => {
                  const count = destinations.filter(
                    (d) => d.category.toLowerCase() === cat.name.toLowerCase()
                  ).length;
                  return (
                    <li
                      key={cat.name}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-md bg-warm-cream border border-cream-border"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`px-2.5 py-0.5 rounded-full font-label text-[12px] font-semibold truncate ${cat.badgeClass}`}
                        >
                          {cat.name}
                        </span>
                        <span className="font-body text-[13px] text-midnight-muted tabular-nums shrink-0">
                          {count}
                        </span>
                      </div>
                      <button
                        type="button"
                        disabled={categories.length <= 1}
                        onClick={() => {
                          deleteCategory(cat.name);
                          showToast(`Removed category "${cat.name}"`);
                        }}
                        aria-label={`Remove ${cat.name} category`}
                        className="p-1 rounded-full text-midnight-muted hover:text-raspberry hover:bg-raspberry-soft disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </li>
                  );
                })}
              </ul>

              <form
                onSubmit={handleAddCategory}
                className="pt-4 border-t border-cream-border flex flex-col gap-2"
              >
                <label
                  htmlFor="new-category-name"
                  className="font-label text-[12px] font-semibold text-midnight"
                >
                  New Category
                </label>
                <div className="flex items-center gap-2">
                  <input
                    id="new-category-name"
                    type="text"
                    required
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="e.g. Culinary"
                    className="flex-1 min-w-0 px-3.5 py-2 rounded-md bg-warm-cream border border-cream-border font-body text-[14px] text-midnight focus:outline-none focus:border-coral focus:ring-2 focus:ring-coral/30"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-full bg-midnight text-on-midnight font-label text-[13px] font-semibold hover:bg-coral hover:text-on-coral transition-colors cursor-pointer shrink-0"
                  >
                    Add
                  </button>
                </div>
              </form>
            </section>
          </div>
        </main>
      </div>

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-2.5 rounded-full bg-midnight text-warm-cream border border-apricot/40 shadow-lg font-label text-[13px] font-semibold"
        >
          <CheckCircle2 className="w-4 h-4 text-apricot shrink-0" aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
