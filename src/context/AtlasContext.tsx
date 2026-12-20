import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  INITIAL_DESTINATIONS,
  INITIAL_CATEGORIES,
  type DestinationEntry,
  type CategoryMeta,
} from '../data/destinationsData';

const DEST_STORAGE_KEY = 'travelbharat_destinations_v1';
const CAT_STORAGE_KEY = 'travelbharat_categories_v1';

interface RouteState {
  path: string;
  query: Record<string, string>;
}

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, searchPart] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const query: Record<string, string> = {};
  if (searchPart) {
    const params = new URLSearchParams(searchPart);
    params.forEach((value, key) => {
      query[key] = value;
    });
  }
  return { path, query };
}

interface AtlasContextValue {
  route: RouteState;
  navigate: (to: string, options?: { scrollTop?: boolean; sectionId?: string }) => void;
  goBack: (fallbackTo?: string) => void;
  canGoBack: boolean;
  searchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  destinations: DestinationEntry[];
  categories: CategoryMeta[];
  addDestination: (entry: Omit<DestinationEntry, 'id'>) => void;
  updateDestination: (id: string, entry: Omit<DestinationEntry, 'id'>) => void;
  deleteDestination: (id: string) => void;
  addCategory: (name: string) => void;
  deleteCategory: (name: string) => void;
  resetAdminData: () => void;
}

const AtlasContext = createContext<AtlasContextValue | null>(null);

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function AtlasProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteState>(() => parseHash());
  const [searchOpen, setSearchOpen] = useState(false);

  const [destinations, setDestinations] = useState<DestinationEntry[]>(() => {
    const loaded = loadStored<DestinationEntry[]>(DEST_STORAGE_KEY, INITIAL_DESTINATIONS);
    return loaded.map((item) => {
      if (item.id === 'varanasi-ghats' && item.image.includes('hero_taj_mahal')) {
        return { ...item, image: INITIAL_DESTINATIONS.find((d) => d.id === 'varanasi-ghats')!.image };
      }
      if (item.id === 'mahabalipuram' && item.image.includes('tn_meenakshi_madurai')) {
        return { ...item, image: INITIAL_DESTINATIONS.find((d) => d.id === 'mahabalipuram')!.image };
      }
      return item;
    });
  });
  const [categories, setCategories] = useState<CategoryMeta[]>(() =>
    loadStored<CategoryMeta[]>(CAT_STORAGE_KEY, INITIAL_CATEGORIES)
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(DEST_STORAGE_KEY, JSON.stringify(destinations));
    } catch {
      // Ignore storage quota errors
    }
  }, [destinations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(CAT_STORAGE_KEY, JSON.stringify(categories));
    } catch {
      // Ignore storage quota errors
    }
  }, [categories]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const historyRef = useRef<string[]>([]);
  const [canGoBack, setCanGoBack] = useState(false);

  const navigate = useCallback(
    (to: string, options?: { scrollTop?: boolean; sectionId?: string }) => {
      const normalized = to.startsWith('/') ? to : `/${to}`;
      const currentRaw = window.location.hash.replace(/^#/, '') || '/';
      const currentNormalized = currentRaw.startsWith('/') ? currentRaw : `/${currentRaw}`;

      if (currentNormalized !== normalized) {
        historyRef.current.push(currentNormalized);
        setCanGoBack(true);
      }

      window.location.hash = `#${normalized}`;
      setRoute(parseHash());
      setSearchOpen(false);

      if (options?.sectionId) {
        window.setTimeout(() => {
          const el = document.getElementById(options.sectionId!);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      } else if (options?.scrollTop !== false) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const goBack = useCallback((fallbackTo = '/') => {
    const prev = historyRef.current.pop();
    setCanGoBack(historyRef.current.length > 0);
    const target = prev || (fallbackTo.startsWith('/') ? fallbackTo : `/${fallbackTo}`);
    window.location.hash = `#${target}`;
    setRoute(parseHash());
    setSearchOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addDestination = useCallback((entry: Omit<DestinationEntry, 'id'>) => {
    const id = `${entry.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;
    setDestinations((prev) => [{ ...entry, id }, ...prev]);
  }, []);

  const updateDestination = useCallback((id: string, entry: Omit<DestinationEntry, 'id'>) => {
    setDestinations((prev) => prev.map((d) => (d.id === id ? { ...entry, id } : d)));
  }, []);

  const deleteDestination = useCallback((id: string) => {
    setDestinations((prev) => prev.filter((d) => d.id !== id));
  }, []);

  const addCategory = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setCategories((prev) => {
      if (prev.some((c) => c.name.toLowerCase() === trimmed.toLowerCase())) return prev;
      return [...prev, { name: trimmed, badgeClass: 'bg-violet-soft text-on-violet-soft' }];
    });
  }, []);

  const deleteCategory = useCallback((name: string) => {
    setCategories((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((c) => c.name !== name);
    });
  }, []);

  const resetAdminData = useCallback(() => {
    setDestinations(INITIAL_DESTINATIONS);
    setCategories(INITIAL_CATEGORIES);
  }, []);

  return (
    <AtlasContext.Provider
      value={{
        route,
        navigate,
        goBack,
        canGoBack,
        searchOpen,
        openSearch: () => setSearchOpen(true),
        closeSearch: () => setSearchOpen(false),
        destinations,
        categories,
        addDestination,
        updateDestination,
        deleteDestination,
        addCategory,
        deleteCategory,
        resetAdminData,
      }}
    >
      {children}
    </AtlasContext.Provider>
  );
}

export function useAtlas() {
  const ctx = useContext(AtlasContext);
  if (!ctx) throw new Error('useAtlas must be used inside AtlasProvider');
  return ctx;
}
