export type Language = 'tr' | 'en';
export type ThemeMode = 'light' | 'dark';
export type Madhhab = 'hanefi' | 'safii' | 'maliki' | 'hanbeli';
export type Gender = 'male' | 'female';
export type FontSize = 'sm' | 'md' | 'lg' | 'xl';
export type ArabicFont = 'mushaf' | 'indopak';

export type RulingType = 'farz' | 'rukun' | 'sart' | 'vacip' | 'sunnet' | 'mustehap';

export type PrayerNotifMode = 'sound' | 'silent' | 'off';

export interface NotificationPrefs {
  imsak: PrayerNotifMode;
  gunes: PrayerNotifMode;
  ogle: PrayerNotifMode;
  ikindi: PrayerNotifMode;
  aksam: PrayerNotifMode;
  yatsi: PrayerNotifMode;
  hydrationReminder: boolean;
  ravzaReminder: boolean;
}

export interface TripInfo {
  startDate: string; // YYYY-MM-DD
  endDate: string;
  flightNo: string;
  hotelName: string;
  hotelRoom: string;
  agencyName: string;
  agencyPhone: string;
  meccaDays: number;
  medinaDays: number;
  firstCity: 'mekke' | 'medine';
  targetUmrahs: number;
  ravzaDateTime: string;
}

export interface EmergencyIdInfo {
  fullName: string;
  hotelName: string;
  hotelAddress?: string;
  bloodType: string;
  emergencyContactName: string;
  emergencyContactPhone: string;
  medicalNotes: string;
}

export interface HotelPin {
  label: string;
  city: 'mekke' | 'medine';
  lat: number;
  lng: number;
  savedAt: string;
}

export interface AppSettings {
  language: Language;
  theme: ThemeMode;
  madhhab: Madhhab;
  gender: Gender;
  femaleSpecialMode: boolean;
  showSunnahNafl: boolean;
  fontSize: FontSize;
  arabicFont: ArabicFont;
  audioSpeed: number;
  notifications: NotificationPrefs;
  trip: TripInfo;
  emergencyId: EmergencyIdInfo;
  hotelPin: HotelPin | null;
  selectedCityId: string;
  byokApiKey: string;
  byokEndpoint: string;
  aiProvider?: 'auto' | 'gemini' | 'openai';
  geminiApiKey?: string;
  nickname?: string;
  manualSarRate: number;
}

export type AppRoute =
  | 'home'
  | 'guides'
  | 'guide_detail'
  | 'ilmihal'
  | 'faq'
  | 'ihram_checker'
  | 'kurban'
  | 'mikat'
  | 'glossary'
  | 'post_umrah'
  | 'tawaf'
  | 'history'
  | 'duas'
  | 'quran'
  | 'esma'
  | 'zikirmatik'
  | 'map'
  | 'siyer_detail'
  | 'hotel_finder'
  | 'spot_recorder'
  | 'prayer_times'
  | 'qibla'
  | 'checklists'
  | 'planner'
  | 'vault'
  | 'notebooks'
  | 'budget'
  | 'road_trip'
  | 'calm_hours'
  | 'official_links'
  | 'sos'
  | 'phrases'
  | 'assistant'
  | 'family'
  | 'esim'
  | 'settings';

export interface RouteState {
  route: AppRoute;
  params?: Record<string, string>;
}

export interface WorshipSessionRecord {
  id: string;
  mode: 'umrah_tawaf' | 'nafile_tawaf' | 'say' | 'full_umrah';
  startedAt: string;
  completedAt: string;
  durationSeconds: number;
  tawafLaps: number;
  sayLaps: number;
  stepsCount: number;
  lapDurations: number[];
  notes?: string;
}

export interface SavedSpot {
  id: string;
  kind: 'gate' | 'hotel' | 'shoe_locker' | 'meeting';
  title: string;
  note: string;
  lat: number | null;
  lng: number | null;
  photoBlobKey?: string;
  savedAt: string;
}

export interface VaultDocument {
  id: string;
  category: 'passport' | 'visa' | 'ticket' | 'hotel' | 'nusuk_qr' | 'other';
  title: string;
  mimeType: string;
  blobKey: string;
  addedAt: string;
}

export interface PersonalDuaNote {
  id: string;
  kind: 'dua' | 'selam';
  personName: string;
  text: string;
  done: boolean;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  city: 'mekke' | 'medine' | 'yol';
  title: string;
  body: string;
  tawafCount: number;
  photoBlobKey?: string;
}

export type CurrencyCode = 'TRY' | 'SAR' | 'USD' | 'EUR';

export interface ExpenseItem {
  id: string;
  category: 'official' | 'transport' | 'hotel' | 'food' | 'sim' | 'gifts' | 'other';
  title: string;
  amount: number;
  currency: CurrencyCode;
  date: string;
}

export interface FamilyPin {
  code: string;
  label: string;
  lat: number;
  lng: number;
  timestamp: string;
}
