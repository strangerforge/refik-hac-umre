import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type {
  AppRoute,
  AppSettings,
  RouteState,
  WorshipSessionRecord,
} from '../types/app';
import { storage } from '../services/storage';
import {
  getCachedWeatherAndFx,
  readCachedMetrics,
  type StatusMetrics,
} from '../services/weatherFx';

export const DEFAULT_SETTINGS: AppSettings = {
  language: 'tr',
  theme: 'light',
  madhhab: 'hanefi',
  gender: 'male',
  femaleSpecialMode: false,
  showSunnahNafl: true,
  fontSize: 'md',
  arabicFont: 'mushaf',
  audioSpeed: 1,
  notifications: {
    imsak: 'off',
    gunes: 'off',
    ogle: 'off',
    ikindi: 'off',
    aksam: 'off',
    yatsi: 'off',
    hydrationReminder: false,
    ravzaReminder: false,
  },
  trip: {
    startDate: '',
    endDate: '',
    flightNo: '',
    hotelName: '',
    hotelRoom: '',
    agencyName: '',
    agencyPhone: '',
    meccaDays: 5,
    medinaDays: 3,
    firstCity: 'mekke',
    targetUmrahs: 1,
    ravzaDateTime: '',
  },
  emergencyId: {
    fullName: '',
    hotelName: '',
    hotelAddress: '',
    bloodType: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    medicalNotes: '',
  },
  hotelPin: null,
  selectedCityId: 'mekke',
  byokApiKey: '',
  byokEndpoint: '',
  aiProvider: 'auto',
  geminiApiKey: '',
  nickname: '',
  manualSarRate: 0,
};

interface LastProgress {
  flowId: string;
  stepId: string;
  stepTitle: string;
}

interface AppContextValue {
  settings: AppSettings;
  updateSettings: (patch: Partial<AppSettings>) => void;
  routeState: RouteState;
  navigate: (route: AppRoute, params?: Record<string, string>) => void;
  goBack: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  completedSteps: Record<string, boolean>;
  toggleStepComplete: (stepKey: string) => void;
  clearStepsByPrefix: (prefix: string) => void;
  lastProgress: LastProgress | null;
  setLastProgress: (p: LastProgress) => void;
  isInIhram: boolean;
  setIsInIhram: (v: boolean) => void;
  sessions: WorshipSessionRecord[];
  addSession: (s: WorshipSessionRecord) => void;
  updateSession: (s: WorshipSessionRecord) => void;
  deleteSession: (id: string) => void;
  allMenuOpen: boolean;
  setAllMenuOpen: (v: boolean) => void;
  liveMetrics: StatusMetrics;
  metricsLoading: boolean;
  refreshMetrics: () => Promise<StatusMetrics>;
  resetAllAppData: () => Promise<void>;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(() => {
    const saved = storage.get<Partial<AppSettings>>('settings', {});
    // Migrate legacy v1.0/v1.1 default manualSarRate (9.8) so live FX takes effect automatically
    if (!storage.get<boolean>('fx_auto_migrated', false)) {
      if (saved.manualSarRate === 9.8) {
        saved.manualSarRate = 0;
      }
      storage.set('fx_auto_migrated', true);
    }
    return {
      ...DEFAULT_SETTINGS,
      ...saved,
    };
  });
  const [liveMetrics, setLiveMetrics] = useState<StatusMetrics>(() => readCachedMetrics());
  const [metricsLoading, setMetricsLoading] = useState(false);
  const [historyStack, setHistoryStack] = useState<RouteState[]>([{ route: 'home' }]);
  const [favorites, setFavorites] = useState<string[]>(() => storage.get<string[]>('favorites', []));
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>(() =>
    storage.get<Record<string, boolean>>('completed_steps', {})
  );
  const [lastProgress, setLastProgressState] = useState<LastProgress | null>(() =>
    storage.get<LastProgress | null>('last_progress', null)
  );
  const [isInIhram, setIsInIhramState] = useState<boolean>(() =>
    storage.get<boolean>('in_ihram', false)
  );
  const [sessions, setSessions] = useState<WorshipSessionRecord[]>(() =>
    storage.get<WorshipSessionRecord[]>('sessions', [])
  );
  const [allMenuOpen, setAllMenuOpen] = useState(false);

  const routeState = historyStack[historyStack.length - 1];

  const refreshMetrics = useCallback(async () => {
    setMetricsLoading(true);
    try {
      const updated = await getCachedWeatherAndFx(true);
      setLiveMetrics(updated);
      return updated;
    } finally {
      setMetricsLoading(false);
    }
  }, []);

  // Automatically fetch live exchange rates & weather on app launch (when online) and on reconnect
  useEffect(() => {
    if (typeof navigator === 'undefined' || navigator.onLine !== false) {
      void refreshMetrics();
    }
    const onOnline = () => {
      void refreshMetrics();
    };
    window.addEventListener('online', onOnline);
    return () => window.removeEventListener('online', onOnline);
  }, [refreshMetrics]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = settings.language;
    html.dataset.theme = settings.theme;
    html.dataset.fontSize = settings.fontSize;
    html.dataset.arabicFont = settings.arabicFont;
    storage.set('settings', settings);
  }, [settings]);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  }, []);

  const navigate = useCallback((route: AppRoute, params?: Record<string, string>) => {
    setAllMenuOpen(false);
    setHistoryStack((prev) => {
      const next = [...prev.slice(-24), { route, params }];
      return next;
    });
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const goBack = useCallback(() => {
    setHistoryStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ route: 'home' }]));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      storage.set('favorites', next);
      return next;
    });
  }, []);

  const isFavorite = useCallback((id: string) => favorites.includes(id), [favorites]);

  const toggleStepComplete = useCallback((stepKey: string) => {
    setCompletedSteps((prev) => {
      const next = { ...prev, [stepKey]: !prev[stepKey] };
      storage.set('completed_steps', next);
      return next;
    });
  }, []);

  const clearStepsByPrefix = useCallback((prefix: string) => {
    setCompletedSteps((prev) => {
      const next: Record<string, boolean> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (!k.startsWith(prefix)) next[k] = v;
      }
      storage.set('completed_steps', next);
      return next;
    });
  }, []);

  const setLastProgress = useCallback((p: LastProgress) => {
    setLastProgressState(p);
    storage.set('last_progress', p);
  }, []);

  const setIsInIhram = useCallback((v: boolean) => {
    setIsInIhramState(v);
    storage.set('in_ihram', v);
  }, []);

  const addSession = useCallback((s: WorshipSessionRecord) => {
    setSessions((prev) => {
      const next = [s, ...prev];
      storage.set('sessions', next);
      return next;
    });
  }, []);

  const updateSession = useCallback((s: WorshipSessionRecord) => {
    setSessions((prev) => {
      const next = prev.map((item) => (item.id === s.id ? s : item));
      storage.set('sessions', next);
      return next;
    });
  }, []);

  const deleteSession = useCallback((id: string) => {
    setSessions((prev) => {
      const next = prev.filter((item) => item.id !== id);
      storage.set('sessions', next);
      return next;
    });
  }, []);

  const resetAllAppData = useCallback(async () => {
    await storage.clearAll();
    setSettings(DEFAULT_SETTINGS);
    setFavorites([]);
    setCompletedSteps({});
    setLastProgressState(null);
    setIsInIhramState(false);
    setSessions([]);
    setLiveMetrics(readCachedMetrics());
  }, []);

  return (
    <AppContext.Provider
      value={{
        settings,
        updateSettings,
        routeState,
        navigate,
        goBack,
        favorites,
        toggleFavorite,
        isFavorite,
        completedSteps,
        toggleStepComplete,
        clearStepsByPrefix,
        lastProgress,
        setLastProgress,
        isInIhram,
        setIsInIhram,
        sessions,
        addSession,
        updateSession,
        deleteSession,
        allMenuOpen,
        setAllMenuOpen,
        liveMetrics,
        metricsLoading,
        refreshMetrics,
        resetAllAppData,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
