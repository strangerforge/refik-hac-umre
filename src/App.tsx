import React, { useEffect, useMemo, useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import { HomeScreen } from './features/home/HomeScreen';
import { GuidesScreen } from './features/guides/GuidesScreen';
import { StepDetailView } from './features/guides/StepDetailView';
import {
  FaqScreen,
  GlossaryScreen,
  IhramCheckerScreen,
  IlmihalScreen,
  KurbanScreen,
  MikatScreen,
  PostUmrahScreen,
} from './features/guides/LibraryScreens';
import { TawafCounterScreen } from './features/tawaf/TawafCounterScreen';
import { HistoryScreen } from './features/tawaf/HistoryScreen';
import { DuasScreen } from './features/duas/DuasScreen';
import { QuranScreen } from './features/duas/QuranScreen';
import { EsmaScreen } from './features/duas/EsmaScreen';
import { ZikirmatikScreen } from './features/duas/ZikirmatikScreen';
import { MapScreen } from './features/map/MapScreen';
import { SiyerDetailScreen } from './features/map/SiyerDetailScreen';
import { HotelFinderScreen } from './features/map/HotelFinderScreen';
import { SpotRecorderScreen } from './features/map/SpotRecorderScreen';
import { PrayerTimesScreen } from './features/prayer/PrayerTimesScreen';
import { QiblaScreen } from './features/prayer/QiblaScreen';
import { ChecklistScreen } from './features/travel/ChecklistScreen';
import { PlannerScreen } from './features/travel/PlannerScreen';
import { VaultScreen } from './features/travel/VaultScreen';
import { NotebooksScreen } from './features/travel/NotebooksScreen';
import { BudgetScreen } from './features/travel/BudgetScreen';
import { RoadTripScreen } from './features/travel/RoadTripScreen';
import { CalmHoursScreen } from './features/travel/CalmHoursScreen';
import { OfficialLinksScreen } from './features/travel/OfficialLinksScreen';
import { SosScreen } from './features/assist/SosScreen';
import { PhrasesTranslateScreen } from './features/assist/PhrasesTranslateScreen';
import { AssistantScreen } from './features/assist/AssistantScreen';
import { FamilyCommunityScreen } from './features/assist/FamilyCommunityScreen';
import { EsimGuideScreen } from './features/assist/EsimGuideScreen';
import { SettingsScreen } from './features/assist/SettingsScreen';
import { calculateDailyTimes, formatCountdown, formatTimeHHMM } from './services/prayerTimes';
import { findCityById, getCityTimeZone } from './data/cities';
import { registerSearchProvider, type SearchResult } from './services/search';
import { DUAS_LIST } from './data/duas';
import { SIYER_PLACES } from './data/siyerPlaces';
import { FAQ_ITEMS, GLOSSARY_TERMS } from './data/library';
import type { FlowId } from './data/guides';
import type { CounterMode } from './services/tawafEngine';

let providersRegistered = false;
if (!providersRegistered) {
  providersRegistered = true;
  registerSearchProvider((q, lang) => {
    const out: SearchResult[] = [];
    for (const d of DUAS_LIST) {
      if (
        `${d.titleTr} ${d.titleEn} ${d.trMeaning} ${d.enMeaning}`
          .toLocaleLowerCase('tr-TR')
          .includes(q)
      ) {
        out.push({
          id: d.id,
          title: lang === 'tr' ? d.titleTr : d.titleEn,
          subtitle: lang === 'tr' ? d.trMeaning.slice(0, 68) : d.enMeaning.slice(0, 68),
          category: 'Dua',
          route: 'duas' as const,
          params: { q },
        });
        if (out.length >= 6) break;
      }
    }
    for (const sp of SIYER_PLACES) {
      if (
        `${sp.nameTr} ${sp.nameEn} ${sp.shortTr} ${sp.shortEn}`
          .toLocaleLowerCase('tr-TR')
          .includes(q)
      ) {
        out.push({
          id: sp.id,
          title: lang === 'tr' ? sp.nameTr : sp.nameEn,
          subtitle: lang === 'tr' ? sp.shortTr : sp.shortEn,
          category: lang === 'tr' ? 'Mekân' : 'Place',
          route: 'siyer_detail' as const,
          params: { id: sp.id },
        });
      }
    }
    for (const g of GLOSSARY_TERMS) {
      if (
        `${g.term} ${g.meaningTr} ${g.meaningEn}`
          .toLocaleLowerCase('tr-TR')
          .includes(q)
      ) {
        out.push({
          id: `gl-${g.term}`,
          title: g.term,
          subtitle: lang === 'tr' ? g.meaningTr : g.meaningEn,
          category: lang === 'tr' ? 'Sözlük' : 'Glossary',
          route: 'glossary' as const,
        });
      }
    }
    for (const f of FAQ_ITEMS) {
      if (
        `${f.qTr} ${f.aTr} ${f.qEn} ${f.aEn}`
          .toLocaleLowerCase('tr-TR')
          .includes(q)
      ) {
        out.push({
          id: f.id,
          title: lang === 'tr' ? f.qTr : f.qEn,
          subtitle: f.source,
          category: lang === 'tr' ? 'SSS' : 'FAQ',
          route: 'faq' as const,
        });
      }
    }
    return out;
  });
}

const PRAYER_NAMES_TR: Record<string, string> = {
  imsak: 'İmsak',
  gunes: 'Güneş',
  ogle: 'Öğle',
  ikindi: 'İkindi',
  aksam: 'Akşam',
  yatsi: 'Yatsı',
};

const PRAYER_NAMES_EN: Record<string, string> = {
  imsak: 'Fajr',
  gunes: 'Sunrise',
  ogle: 'Dhuhr',
  ikindi: 'Asr',
  aksam: 'Maghrib',
  yatsi: 'Isha',
};

class ScreenBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div className="refik-card p-6 text-center text-sm">
          <p className="font-bold">Bir ekran yüklenirken geçici sorun oluştu.</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false })}
            className="refik-gold-btn mt-3 px-4 py-2 text-xs"
          >
            Yeniden Dene
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function ActiveRouter() {
  const { routeState, settings } = useApp();
  const lang = settings.language;
  const [minuteTick, setMinuteTick] = useState(() => Math.floor(Date.now() / 60_000));

  useEffect(() => {
    const id = setInterval(() => setMinuteTick(Math.floor(Date.now() / 60_000)), 60_000);
    return () => clearInterval(id);
  }, []);

  const nextPrayer = useMemo(() => {
    const city = findCityById(settings.selectedCityId || 'mekke');
    const cityTz = getCityTimeZone(city);
    const method = city.country === 'Türkiye' ? 'turkey' : 'umm_al_qura';
    const sched = calculateDailyTimes(
      { lat: city.lat, lng: city.lng },
      new Date(),
      method,
      settings.madhhab,
      cityTz
    );
    const name =
      lang === 'tr'
        ? PRAYER_NAMES_TR[sched.nextPrayerKey]
        : PRAYER_NAMES_EN[sched.nextPrayerKey];
    return {
      name,
      timeStr: formatTimeHHMM(sched.nextPrayerTime, cityTz),
      remainingLabel:
        lang === 'tr'
          ? `${formatCountdown(sched.countdownSeconds, 'tr')} kaldı`
          : `in ${formatCountdown(sched.countdownSeconds, 'en')}`,
    };
  }, [settings.selectedCityId, settings.madhhab, lang, minuteTick]);

  const { route, params } = routeState;

  const renderScreen = () => {
    switch (route) {
      case 'home':
        return <HomeScreen nextPrayer={nextPrayer} />;
      case 'guides':
        return <GuidesScreen />;
      case 'guide_detail':
        return (
          <StepDetailView
            flowId={(params?.flowId as FlowId) || 'umre'}
            stepId={params?.stepId || 'umre-1'}
          />
        );
      case 'ilmihal':
        return <IlmihalScreen />;
      case 'faq':
        return <FaqScreen />;
      case 'ihram_checker':
        return <IhramCheckerScreen />;
      case 'kurban':
        return <KurbanScreen />;
      case 'mikat':
        return <MikatScreen />;
      case 'glossary':
        return <GlossaryScreen />;
      case 'post_umrah':
        return <PostUmrahScreen />;
      case 'tawaf':
        return (
          <TawafCounterScreen
            initialMode={(params?.mode as CounterMode) || 'umrah_tawaf'}
          />
        );
      case 'history':
        return <HistoryScreen />;
      case 'duas':
        return <DuasScreen initialQuery={params?.q || ''} />;
      case 'quran':
        return <QuranScreen />;
      case 'esma':
        return <EsmaScreen />;
      case 'zikirmatik':
        return (
          <ZikirmatikScreen
            initialMode={(params?.mode as 'tesbihat33' | 'free' | 'esma99') || 'tesbihat33'}
          />
        );
      case 'map':
        return <MapScreen />;
      case 'siyer_detail':
        return <SiyerDetailScreen id={params?.id || 's-1'} />;
      case 'hotel_finder':
        return <HotelFinderScreen />;
      case 'spot_recorder':
        return <SpotRecorderScreen />;
      case 'prayer_times':
        return <PrayerTimesScreen />;
      case 'qibla':
        return <QiblaScreen />;
      case 'checklists':
        return <ChecklistScreen />;
      case 'planner':
        return <PlannerScreen />;
      case 'vault':
        return <VaultScreen />;
      case 'notebooks':
        return <NotebooksScreen />;
      case 'budget':
        return <BudgetScreen />;
      case 'road_trip':
        return <RoadTripScreen />;
      case 'calm_hours':
        return <CalmHoursScreen />;
      case 'official_links':
        return <OfficialLinksScreen />;
      case 'sos':
        return <SosScreen />;
      case 'phrases':
        return <PhrasesTranslateScreen />;
      case 'assistant':
        return <AssistantScreen />;
      case 'family':
        return <FamilyCommunityScreen />;
      case 'esim':
        return <EsimGuideScreen />;
      case 'settings':
        return <SettingsScreen />;
      default:
        return <HomeScreen nextPrayer={nextPrayer} />;
    }
  };

const ROUTE_TITLES: Record<string, { tr: string; en: string }> = {
  guides: { tr: 'İbadet Rehberi', en: 'Worship Guides' },
  guide_detail: { tr: 'Adım Detayı', en: 'Step Details' },
  ilmihal: { tr: 'Hac & Umre İlmihali', en: 'Fiqh Guide' },
  faq: { tr: 'Sıkça Sorulanlar', en: 'Fiqh FAQ' },
  ihram_checker: { tr: 'İhram Yasakları', en: 'Ihram Checker' },
  kurban: { tr: 'Kurban Hükümleri', en: 'Qurbani Rules' },
  mikat: { tr: 'Mikat Mahalleri', en: 'Miqat Guide' },
  glossary: { tr: 'Terimler Sözlüğü', en: 'Glossary' },
  post_umrah: { tr: 'Umre Sonrası', en: 'Post-Umrah' },
  tawaf: { tr: 'Tavaf & Sa’y Sayacı', en: 'Tawaf & Sa’y Counter' },
  history: { tr: 'Yolculuk Geçmişim', en: 'Journey History' },
  duas: { tr: 'Dualar', en: 'Duas' },
  quran: { tr: 'Kur’an-ı Kerim', en: 'Holy Quran' },
  esma: { tr: 'Esmâ-ül Hüsnâ', en: '99 Names' },
  zikirmatik: { tr: 'Zikirmatik', en: 'Zikirmatik' },
  map: { tr: 'Mekke & Medine Haritası', en: 'Mecca & Medina Map' },
  siyer_detail: { tr: 'Siyer Noktası', en: 'Historical Site' },
  hotel_finder: { tr: 'Beni Otele Götür', en: 'Hotel Finder' },
  spot_recorder: { tr: 'Kapı & Konum Kaydet', en: 'Spot Recorder' },
  prayer_times: { tr: 'Namaz Vakitleri', en: 'Prayer Times' },
  qibla: { tr: 'Kıble Pusulası', en: 'Qibla Compass' },
  checklists: { tr: 'Hazırlık Listeleri', en: 'Checklists' },
  planner: { tr: 'Seyahat Planlayıcı', en: 'Trip Planner' },
  vault: { tr: 'Belge Kasası', en: 'Document Vault' },
  notebooks: { tr: 'Dua Defteri & Günlük', en: 'Notebooks' },
  budget: { tr: 'Kur & Bütçe', en: 'Currency & Budget' },
  road_trip: { tr: 'Karayolu & Otopark', en: 'Road-Trip Guide' },
  calm_hours: { tr: 'Sakin Saatler & Su', en: 'Calm Hours' },
  official_links: { tr: 'Resmî Bağlantılar', en: 'Official Links' },
  sos: { tr: 'SOS / Acil Yardım', en: 'SOS / Emergency' },
  phrases: { tr: 'Arapça Konuşma & Çeviri', en: 'Phrases & Translate' },
  assistant: { tr: 'Soru-Cevap Asistanı', en: 'Q&A Assistant' },
  family: { tr: 'Aile & Kafile', en: 'Family & Group' },
  esim: { tr: 'Suudi eSIM Rehberi', en: 'Saudi eSIM Guide' },
  settings: { tr: 'Ayarlar', en: 'Settings' },
};

  const routeTitle = route === 'home' ? undefined : ROUTE_TITLES[route]?.[lang];

  return (
    <Layout title={routeTitle}>
      <ScreenBoundary>{renderScreen()}</ScreenBoundary>
    </Layout>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ActiveRouter />
    </AppProvider>
  );
}
