import type { AppRoute, Language } from '../types/app';
import { DAILY_AYAH_HADITH, DAILY_DUAS } from '../data/dailyContent';

export interface SearchResult {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  route: AppRoute;
  params?: Record<string, string>;
}

type SearchProvider = (query: string, lang: Language) => SearchResult[];
const extraProviders: SearchProvider[] = [];

export function registerSearchProvider(provider: SearchProvider): void {
  extraProviders.push(provider);
}

const STATIC_TOOLS: Array<{
  id: string;
  tr: string;
  en: string;
  keywords: string;
  route: AppRoute;
  params?: Record<string, string>;
}> = [
  { id: 't-tawaf', tr: 'GPS Tavaf ve Sa’y Sayacı', en: 'GPS Tawaf & Sa’y Counter', keywords: 'tavaf say savt gps tesbih kabe', route: 'tawaf' },
  { id: 't-nafile', tr: 'Sadece Nafile Tavaf Başlat', en: 'Start Nafl Tawaf Only', keywords: 'nafile tavaf sayac', route: 'tawaf', params: { mode: 'nafile_tawaf' } },
  { id: 't-guides', tr: 'Adım Adım Umre ve Hac Rehberi', en: 'Step-by-Step Umrah & Hajj Guides', keywords: 'umre hac temettu kiran ifrad medine ihram tiras', route: 'guides' },
  { id: 't-duas', tr: 'Umre ve Hac Duaları', en: 'Umrah & Hajj Duas', keywords: 'dua telbiye niyet tavaf say zemzem', route: 'duas' },
  { id: 't-quran', tr: 'Kur’an-ı Kerim (İnternetsiz)', en: 'Full Offline Quran', keywords: 'kuran sure ayet mushaf indopak', route: 'quran' },
  { id: 't-esma', tr: 'Esmâ-ül Hüsnâ (99 İsim)', en: 'Asma-ul Husna (99 Names)', keywords: 'esma 99 isim allah', route: 'esma' },
  { id: 't-zikir', tr: 'Zikirmatik ve 33’lü Tesbihat', en: 'Dhikr Counter & Tasbih', keywords: 'zikir tesbih subhanallah elhamdulillah', route: 'zikirmatik' },
  { id: 't-map', tr: 'Çevrimdışı Mekke & Medine Haritası', en: 'Offline Mecca & Medina Map', keywords: 'harita harem kapi kadin wc abdest zemzem siyer', route: 'map' },
  { id: 't-hotel', tr: 'Beni Otele Götür', en: 'Take Me to My Hotel', keywords: 'otel donus pusula yon', route: 'hotel_finder' },
  { id: 't-spot', tr: 'Kapı ve Ayakkabı Dolabı Kaydet', en: 'Gate & Shoe Locker Saver', keywords: 'kapi ayakkabi dolap fotograf konum', route: 'spot_recorder' },
  { id: 't-prayer', tr: 'Namaz Vakitleri (Kerahat, Kuşluk, Teheccüd)', en: 'Prayer Times', keywords: 'namaz vakit ezan kerahat kusluk teheccud', route: 'prayer_times' },
  { id: 't-qibla', tr: 'İnternetsiz Kıble Pusulası', en: 'Offline Qibla Compass', keywords: 'kible pusula yon sehir', route: 'qibla' },
  { id: 't-check', tr: 'Hazırlık ve Otel Çıkış Listeleri', en: 'Preparation & Checkout Checklists', keywords: 'valiz hazirlik pasaport vize menenjit cikis', route: 'checklists' },
  { id: 't-plan', tr: 'Seyahat Planlayıcı ve Örnek Programlar', en: 'Trip Planner & Sample Itineraries', keywords: 'plan program 7 gun 10 gun ravza nusuk', route: 'planner' },
  { id: 't-vault', tr: 'Çevrimdışı Belge Kasası', en: 'Offline Document Vault', keywords: 'belge pasaport vize bilet qr kasa', route: 'vault' },
  { id: 't-note', tr: 'Dua Defteri, Selam Listesi ve Günlük', en: 'Dua Notebook, Selam List & Journal', keywords: 'dua defteri selam ravza gunluk ani', route: 'notebooks' },
  { id: 't-budget', tr: 'Çoklu Para Birimli Bütçe ve Kur', en: 'Multi-Currency Budget & SAR Converter', keywords: 'riyal sar tl dolar euro butce harcama maliyet', route: 'budget' },
  { id: 't-road', tr: 'Karayolu Umre ve Otopark Rehberi', en: 'Road-Trip Umrah & Parking Guide', keywords: 'karayolu araba karavan rota sinir otopark kudai', route: 'road_trip' },
  { id: 't-ihram', tr: 'İhramım Bozuldu mu? Hızlı Kontrol', en: 'Ihram Penalty Checker', keywords: 'ihram yasak sabun koku sac tirnak ceza dem sadaka', route: 'ihram_checker' },
  { id: 't-ilmihal', tr: 'Diyanet Hac ve Umre İlmihali', en: 'Diyanet Fiqh Compendium', keywords: 'ilmihal diyanet farz vacip sunnet', route: 'ilmihal' },
  { id: 't-faq', tr: 'Sıkça Sorulan Sorular (DİYK)', en: 'Frequently Asked Questions', keywords: 'soru cevap fetva adet abdest', route: 'faq' },
  { id: 't-glossary', tr: 'Hac ve Umre Terimleri Sözlüğü (90+)', en: 'Hajj & Umrah Glossary (90+)', keywords: 'sozluk terim remel iztiba mikat cemerat', route: 'glossary' },
  { id: 't-kurban', tr: 'Kurban (Hedy / Ceza) Hükümleri', en: 'Qurbani / Hady Rules', keywords: 'kurban hedy dem bedene', route: 'kurban' },
  { id: 't-mikat', tr: 'Mikat Mahalleri Rehberi', en: 'Miqat Stations Guide', keywords: 'mikat zulhuleyfe tenim cirane yelemlen', route: 'mikat' },
  { id: 't-post', tr: 'Umre Sonrası Rehberi', en: 'Post-Umrah Guide', keywords: 'umre sonrasi kabul alamet zemzem', route: 'post_umrah' },
  { id: 't-sos', tr: 'SOS / Kayboldum ve Acil Numaralar', en: 'SOS / Lost & Emergency Numbers', keywords: 'sos kayboldum 911 937 acil kimlik', route: 'sos' },
  { id: 't-phrases', tr: 'Arapça Konuşma Kartları ve Canlı Çeviri', en: 'Arabic Phrase Cards & Live Translate', keywords: 'arapca ceviri konusma kart taksi otel eczane', route: 'phrases' },
  { id: 't-assist', tr: 'Soru-Cevap Asistanı', en: 'Q&A Assistant', keywords: 'asistan yapay zeka sor', route: 'assistant' },
  { id: 't-family', tr: 'Aile Kodu, Kafile ve Manevi Hedefler', en: 'Family Code & Group Goals', keywords: 'aile kodu kafile topluluk yaris', route: 'family' },
  { id: 't-esim', tr: 'Suudi Arabistan eSIM Rehberi', en: 'Saudi Arabia eSIM Guide', keywords: 'esim internet hat', route: 'esim' },
  { id: 't-history', tr: 'Yolculuk Geçmişim (Oturumlar)', en: 'Journey History', keywords: 'gecmis oturum pdf ozet', route: 'history' },
];

export function searchAllContent(rawQuery: string, lang: Language): SearchResult[] {
  const q = rawQuery.trim().toLocaleLowerCase('tr-TR');
  if (!q) return [];

  const results: SearchResult[] = [];

  for (const item of STATIC_TOOLS) {
    const title = lang === 'tr' ? item.tr : item.en;
    const hay = `${item.tr} ${item.en} ${item.keywords}`.toLocaleLowerCase('tr-TR');
    if (hay.includes(q)) {
      results.push({
        id: item.id,
        title,
        subtitle: lang === 'tr' ? 'Uygulama Aracı' : 'App Tool',
        category: lang === 'tr' ? 'Araç' : 'Tool',
        route: item.route,
        params: item.params,
      });
    }
  }

  for (const dua of DAILY_DUAS) {
    const hay = `${dua.titleTr} ${dua.titleEn} ${dua.trPronunciation} ${dua.trMeaning} ${dua.enMeaning}`.toLocaleLowerCase('tr-TR');
    if (hay.includes(q)) {
      results.push({
        id: dua.id,
        title: lang === 'tr' ? dua.titleTr : dua.titleEn,
        subtitle: lang === 'tr' ? dua.trMeaning.slice(0, 72) : dua.enMeaning.slice(0, 72),
        category: lang === 'tr' ? 'Dua' : 'Dua',
        route: 'duas',
        params: { q: rawQuery },
      });
    }
  }

  for (const item of DAILY_AYAH_HADITH) {
    const hay = `${item.textTr} ${item.textEn} ${item.source}`.toLocaleLowerCase('tr-TR');
    if (hay.includes(q)) {
      results.push({
        id: item.id,
        title: item.source,
        subtitle: lang === 'tr' ? item.textTr : item.textEn,
        category: item.kind === 'ayet' ? (lang === 'tr' ? 'Ayet' : 'Ayah') : 'Hadis',
        route: 'home',
      });
    }
  }

  for (const provider of extraProviders) {
    results.push(...provider(q, lang));
  }

  const seen = new Set<string>();
  return results.filter((r) => {
    if (seen.has(r.id)) return false;
    seen.add(r.id);
    return true;
  }).slice(0, 30);
}
