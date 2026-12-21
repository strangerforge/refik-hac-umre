export type PoiCategory =
  | 'kapilar'
  | 'kadin_wc'
  | 'wc'
  | 'abdest'
  | 'zemzem'
  | 'saglik'
  | 'otobus'
  | 'market_yemek'
  | 'otopark';

export interface MapPoi {
  id: string;
  city: 'mekke' | 'medine';
  category: PoiCategory;
  nameTr: string;
  nameEn: string;
  gateNo?: string;
  lat: number;
  lng: number;
  noteTr: string;
  noteEn: string;
}

export const MAP_POIS: MapPoi[] = [
  // Mescid-i Haram Major Gates (selected landmarks out of 140 gates + numbered zones)
  { id: 'p-1', city: 'mekke', category: 'kapilar', gateNo: '1', nameTr: 'Kral Abdülaziz Kapısı (Kapı 1)', nameEn: 'King Abdulaziz Gate (Gate 1)', lat: 21.4209, lng: 39.8260, noteTr: 'Saat Kulesi (Ebrâcü’l-Beyt) yönünden ana giriş.', noteEn: 'Main southern entrance facing Clock Tower.' },
  { id: 'p-2', city: 'mekke', category: 'kapilar', gateNo: '79', nameTr: 'Kral Fahd Kapısı (Kapı 79)', nameEn: 'King Fahd Gate (Gate 79)', lat: 21.4222, lng: 39.8235, noteTr: 'Batı cephesi ana giriş, engelli rampası mevcut.', noteEn: 'Main western gate with wheelchair ramp.' },
  { id: 'p-3', city: 'mekke', category: 'kapilar', gateNo: '45', nameTr: 'El-Fetih Kapısı (Kapı 45)', nameEn: 'Bab al-Fath (Gate 45)', lat: 21.4245, lng: 39.8258, noteTr: 'Kuzey cephe girişi, Gazze/Merve tarafına yakın.', noteEn: 'Northern entrance near Marwa side.' },
  { id: 'p-4', city: 'mekke', category: 'kapilar', gateNo: '62', nameTr: 'Umre Kapısı (Kapı 62)', nameEn: 'Bab al-Umrah (Gate 62)', lat: 21.4239, lng: 39.8240, noteTr: 'Tavaf alanına hızlı erişim sağlayan tarihî kapı.', noteEn: 'Historic gate with direct Mataf access.' },
  { id: 'p-5', city: 'mekke', category: 'kapilar', gateNo: '11', nameTr: 'Safâ Kapısı (Kapı 11)', nameEn: 'Bab as-Safa (Gate 11)', lat: 21.4216, lng: 39.8275, noteTr: 'Sa’y başlangıcı Safâ tepesine en yakın kapı.', noteEn: 'Nearest gate to Mount Safa.' },
  { id: 'p-6', city: 'mekke', category: 'kapilar', gateNo: '25', nameTr: 'Merve Çıkış Kapısı (Kapı 25)', nameEn: 'Marwa Exit Gate (Gate 25)', lat: 21.4252, lng: 39.8273, noteTr: 'Sa’y bitişi ve tıraş/berber alanına çıkış.', noteEn: 'Sa’y exit leading toward barber shops.' },
  { id: 'p-7', city: 'mekke', category: 'kapilar', gateNo: '100', nameTr: 'Kral Abdullah Genişletme Kapısı (Kapı 100)', nameEn: 'King Abdullah Expansion Gate (Gate 100)', lat: 21.4256, lng: 39.8246, noteTr: 'Kuzeydeki en geniş serin namaz holü girişi.', noteEn: 'Large northern expansion prayer hall gate.' },
  { id: 'p-8', city: 'mekke', category: 'kapilar', gateNo: '19', nameTr: 'Bâbü’s-Selâm (Kapı 19)', nameEn: 'Bab al-Salam (Gate 19)', lat: 21.4227, lng: 39.8276, noteTr: 'Doğu cephesi, Mes’a paralel giriş.', noteEn: 'Eastern gate beside Mas’a.' },
  // Kadın WC, WC & Abdest (Mekke)
  { id: 'p-9', city: 'mekke', category: 'kadin_wc', nameTr: 'Kadın WC & Abdest — Saat Kulesi Avlusu (Bölge 3)', nameEn: 'Women WC & Wudu — Clock Tower Plaza', lat: 21.4198, lng: 39.8262, noteTr: 'Asansör ve yürüyen merdivenle alt katta kadınlara özel abdesthane.', noteEn: 'Escalator/elevator access to women-only wudu area.' },
  { id: 'p-10', city: 'mekke', category: 'kadin_wc', nameTr: 'Kadın WC & Abdest — Merve Doğu Avlusu', nameEn: 'Women WC & Wudu — Marwa East Plaza', lat: 21.4257, lng: 39.8280, noteTr: 'Sa’y çıkışı kadınlar için geniş abdest ve lavabo alanı.', noteEn: 'Spacious women restrooms outside Marwa exit.' },
  { id: 'p-11', city: 'mekke', category: 'kadin_wc', nameTr: 'Kadın WC & Abdest — Kral Fahd Batı Avlusu', nameEn: 'Women WC & Wudu — King Fahd West', lat: 21.4220, lng: 39.8224, noteTr: '79 no’lu kapı karşısı kadınlar bölümü.', noteEn: 'Opposite Gate 79, women section.' },
  { id: 'p-12', city: 'mekke', category: 'abdest', nameTr: 'Doğu Avlusu Abdesthanesi (Kapı 11–19)', nameEn: 'East Courtyard Wudu Area', lat: 21.4219, lng: 39.8285, noteTr: 'Safa ve doğu girişine en yakın abdest noktası.', noteEn: 'Nearest wudu point to eastern entrance.' },
  { id: 'p-13', city: 'mekke', category: 'wc', nameTr: 'Kuzey Genişletme Lavabo & WC (Bölge 8)', nameEn: 'North Expansion WC Block 8', lat: 21.4263, lng: 39.8248, noteTr: 'Kuzey avlusunda geniş tuvalet ve abdest kompleksi.', noteEn: 'Large restroom & wudu block in north courtyard.' },
  // Zemzem (Mekke)
  { id: 'p-14', city: 'mekke', category: 'zemzem', nameTr: 'Mataf Çevresi Soğuk Zemzem Sebilleri', nameEn: 'Mataf Chilled Zamzam Dispensers', lat: 21.4225, lng: 39.8256, noteTr: 'Tavaf sonrası soğuk ve ılık Zemzem sebilleri.', noteEn: 'Chilled and room-temp Zamzam stations.' },
  { id: 'p-15', city: 'mekke', category: 'zemzem', nameTr: 'Mes’a (Safâ–Merve) Zemzem İstasyonları', nameEn: 'Mas’a Corridor Zamzam Points', lat: 21.4235, lng: 39.8273, noteTr: 'Sa’y koridoru boyunca her 30 metrede sebil.', noteEn: 'Dispensers every 30m along Sa’y track.' },
  // Sağlık (Mekke)
  { id: 'p-16', city: 'mekke', category: 'saglik', nameTr: 'Ajyad Acil Hastanesi (Harem Yanı)', nameEn: 'Ajyad Emergency Hospital', lat: 21.4193, lng: 39.8277, noteTr: 'Mescid-i Haram’a yürüme mesafesinde 7/24 acil hastane.', noteEn: '24/7 emergency hospital steps from the Haram.' },
  { id: 'p-17', city: 'mekke', category: 'saglik', nameTr: 'Harem İçi İlk Yardım Noktası (Kral Fahd)', nameEn: 'Haram First Aid Station', lat: 21.4227, lng: 39.8239, noteTr: 'Tansiyon, güneş çarpması ve acil müdahale noktası.', noteEn: 'First aid for heat exhaustion & emergencies.' },
  // Otobüs, Market/Yemek, Otopark (Mekke)
  { id: 'p-18', city: 'mekke', category: 'otobus', nameTr: 'Ecyâd / Saat Kulesi Servis Durağı', nameEn: 'Ajyad / Clock Tower Bus Stop', lat: 21.4184, lng: 39.8266, noteTr: 'Mekke içi otel ve Kudai otopark servisleri.', noteEn: 'Hotel shuttles and Kudai park-and-ride.' },
  { id: 'p-19', city: 'mekke', category: 'otobus', nameTr: 'Şebike / İbrahim el-Halil Durağı', nameEn: 'Shubaikah Bus Station', lat: 21.4214, lng: 39.8211, noteTr: 'Batı otelleri ve Ten’îm (Hz. Âişe) ulaşım noktası.', noteEn: 'Shuttle hub for western hotels & Tan’im.' },
  { id: 'p-20', city: 'mekke', category: 'market_yemek', nameTr: 'Ebrâcü’l-Beyt (Saat Kulesi) Yemek & Market Katı', nameEn: 'Clock Tower Food Court & BinDawood Market', lat: 21.4187, lng: 39.8257, noteTr: 'BinDawood süpermarket, eczane ve çok çeşitli lokantalar.', noteEn: 'Supermarket, pharmacies, and wide dining options.' },
  { id: 'p-21', city: 'mekke', category: 'otopark', nameTr: 'Kudai Otoparkı (Ücretsiz + Ring Servis)', nameEn: 'Kudai Parking (Free + Shuttle)', lat: 21.3917, lng: 39.8294, noteTr: 'Özel araç ve karavanlar için ücretsiz; 10–15 dk ring otobüsü.', noteEn: 'Free parking for cars/caravans with shuttle to Haram.' },
  { id: 'p-22', city: 'mekke', category: 'otopark', nameTr: 'Rusaifa Otoparkı', nameEn: 'Rusaifa Parking', lat: 21.4048, lng: 39.7972, noteTr: 'Yüksek kapasiteli otopark; Haramain tren istasyonuna yakın.', noteEn: 'Large capacity lot near Haramain train station.' },
  // Medine POIs
  { id: 'p-23', city: 'medine', category: 'kapilar', gateNo: '37', nameTr: 'Ravza Giriş Kapısı (Avlu 37 / Nusuk)', nameEn: 'Rawdah Entry (Gate 37 / Nusuk)', lat: 24.4666, lng: 39.6122, noteTr: 'Nusuk QR kodlu Ravza-i Mutahhara giriş kontrol noktası.', noteEn: 'Nusuk QR checkpoint for Rawdah entry.' },
  { id: 'p-24', city: 'medine', category: 'kapilar', gateNo: '1', nameTr: 'Bâbü’s-Selâm (Kapı 1)', nameEn: 'Bab al-Salam (Gate 1)', lat: 24.4669, lng: 39.6114, noteTr: 'Hücre-i Saadet selamlama yürüyüş kapısı.', noteEn: 'Salam greeting entrance.' },
  { id: 'p-25', city: 'medine', category: 'kadin_wc', nameTr: 'Kadın WC & Abdest — Medine Kuzey Avlu (Kapı 25)', nameEn: 'Women WC & Wudu — Gate 25 Courtyard', lat: 24.4702, lng: 39.6108, noteTr: 'Hanımların namaz kapısına (25) en yakın abdesthane.', noteEn: 'Closest women wudu facility to Gate 25.' },
  { id: 'p-26', city: 'medine', category: 'abdest', nameTr: 'Doğu Avlu Abdesthanesi (Bakî Tarafı)', nameEn: 'East Courtyard Wudu (Baqi Side)', lat: 24.4680, lng: 39.6134, noteTr: 'Cennetü’l-Bakî ve doğu otellerine yakın abdesthane.', noteEn: 'Near Al-Baqi and eastern hotels.' },
  { id: 'p-27', city: 'medine', category: 'zemzem', nameTr: 'Mescid-i Nebevî Zemzem Noktaları', nameEn: 'Masjid al-Nabawi Zamzam Stations', lat: 24.4682, lng: 39.6111, noteTr: 'Mescit içi sütun aralarında ve şemsiyeli avluda soğuk Zemzem.', noteEn: 'Chilled Zamzam coolers throughout halls and plaza.' },
  { id: 'p-28', city: 'medine', category: 'saglik', nameTr: 'Es-Selâm Sağlık Merkezi (Mescid-i Nebevî Yanı)', nameEn: 'Al-Salam Medical Center', lat: 24.4662, lng: 39.6096, noteTr: 'Mescit güneybatı köşesinde acil sağlık desteği.', noteEn: 'Emergency clinic beside SW plaza.' },
  { id: 'p-29', city: 'medine', category: 'otobus', nameTr: 'Kuba & Uhud Servis / Ring Durağı', nameEn: 'Quba & Uhud Shuttle Stop', lat: 24.4654, lng: 39.6119, noteTr: 'Kuba Mescidi yürüme yolu ve golf/ring araç başlangıcı.', noteEn: 'Quba pedestrian walkway & shuttle pick-up.' },
  { id: 'p-30', city: 'medine', category: 'market_yemek', nameTr: 'Taiba Commercial Center (Yemek & Market)', nameEn: 'Taiba Center Dining & Market', lat: 24.4712, lng: 39.6102, noteTr: 'Kuzey oteller bölgesinde market, hurmacı ve restoranlar.', noteEn: 'Supermarket, dates, and restaurants north of mosque.' },
  { id: 'p-31', city: 'medine', category: 'otopark', nameTr: 'Mescid-i Nebevî Yeraltı Otoparkı (Giriş 4–7)', nameEn: 'Masjid al-Nabawi Underground Parking', lat: 24.4694, lng: 39.6085, noteTr: 'Geniş yeraltı otoparkı, doğrudan avluya asansör.', noteEn: 'Large underground parking with elevator to plaza.' },
];

export function calculateDistanceAndBearing(
  from: { lat: number; lng: number },
  to: { lat: number; lng: number }
): { meters: number; bearingDeg: number } {
  const R = 6_371_000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const toDeg = (r: number) => (r * 180) / Math.PI;
  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.sin(dLng / 2) ** 2;
  const meters = Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));

  const y = Math.sin(dLng) * Math.cos(toRad(to.lat));
  const x =
    Math.cos(toRad(from.lat)) * Math.sin(toRad(to.lat)) -
    Math.sin(toRad(from.lat)) * Math.cos(toRad(to.lat)) * Math.cos(dLng);
  const bearingDeg = Math.round(((toDeg(Math.atan2(y, x)) + 360) % 360) * 10) / 10;

  return { meters, bearingDeg };
}

export function formatDistance(meters: number, lang: 'tr' | 'en' = 'tr'): string {
  if (meters < 1000) return `${Math.round(meters)} m`;
  const km = meters / 1000;
  if (lang === 'tr') {
    return `${km.toLocaleString('tr-TR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km`;
  }
  return `${km.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km`;
}

export function bearingToCompass(bearingDeg: number, lang: 'tr' | 'en' = 'tr'): string {
  const dirsTr = ['K', 'KD', 'D', 'GD', 'G', 'GB', 'B', 'KB'];
  const dirsEn = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const normalized = ((bearingDeg % 360) + 360) % 360;
  const idx = Math.round(normalized / 45) % 8;
  return lang === 'tr' ? dirsTr[idx] : dirsEn[idx];
}

export function buildGoogleMapsDirectionsUrl(
  lat: number,
  lng: number,
  travelMode: 'walking' | 'driving' = 'walking'
): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&travelmode=${travelMode}`;
}

export interface HotelDistrictPreset {
  id: string;
  city: 'mekke' | 'medine';
  labelTr: string;
  labelEn: string;
  lat: number;
  lng: number;
}

export const HOTEL_DISTRICT_PRESETS: HotelDistrictPreset[] = [
  { id: 'mk-ajyad', city: 'mekke', labelTr: 'Ecyâd / Saat Kulesi', labelEn: 'Ajyad / Clock Tower', lat: 21.4187, lng: 39.8257 },
  { id: 'mk-ibrahim', city: 'mekke', labelTr: 'İbrahim el-Halil Caddesi', labelEn: 'Ibrahim al-Khalil St', lat: 21.4165, lng: 39.8226 },
  { id: 'mk-misfalah', city: 'mekke', labelTr: 'Misfalah Bölgesi', labelEn: 'Misfalah District', lat: 21.4126, lng: 39.8235 },
  { id: 'mk-shubaikah', city: 'mekke', labelTr: 'Şebike / Kral Fahd Yönü', labelEn: 'Shubaikah / West Side', lat: 21.4214, lng: 39.8211 },
  { id: 'mk-aziziyah', city: 'mekke', labelTr: 'Aziziye Bölgesi', labelEn: 'Aziziyah District', lat: 21.4043, lng: 39.8698 },
  { id: 'md-markaziyah-n', city: 'medine', labelTr: 'Merkeziyye Kuzey (Taiba)', labelEn: 'Markaziyah North', lat: 24.4712, lng: 39.6102 },
  { id: 'md-markaziyah-e', city: 'medine', labelTr: 'Merkeziyye Doğu (Bakî)', labelEn: 'Markaziyah East (Baqi)', lat: 24.4680, lng: 39.6145 },
  { id: 'md-markaziyah-w', city: 'medine', labelTr: 'Merkeziyye Batı', labelEn: 'Markaziyah West', lat: 24.4675, lng: 39.6068 },
  { id: 'md-markaziyah-s', city: 'medine', labelTr: 'Merkeziyye Güney (Kuba)', labelEn: 'Markaziyah South (Quba)', lat: 24.4642, lng: 39.6119 },
];

export interface HaremGateRange {
  min: number;
  max: number;
  facadeTr: string;
  facadeEn: string;
  nearestMainGateTr: string;
  nearestMainGateEn: string;
  landmarkTr: string;
  landmarkEn: string;
  lat: number;
  lng: number;
}

export const HAREM_GATE_RANGES: HaremGateRange[] = [
  {
    min: 1,
    max: 10,
    facadeTr: 'Güney Cephesi (Saat Kulesi / Ecyâd)',
    facadeEn: 'South Facade (Clock Tower / Ajyad)',
    nearestMainGateTr: 'Kral Abdülaziz Kapısı (Kapı 1)',
    nearestMainGateEn: 'King Abdulaziz Gate (Gate 1)',
    landmarkTr: 'Ebrâcü’l-Beyt (Saat Kulesi) ve Ecyâd otelleri karşısı.',
    landmarkEn: 'Facing Abraj Al Bait Clock Tower & Ajyad hotels.',
    lat: 21.4209,
    lng: 39.8260,
  },
  {
    min: 11,
    max: 25,
    facadeTr: 'Doğu Cephesi (Safâ – Merve / Mes’a)',
    facadeEn: 'East Facade (Safa – Marwa / Mas’a)',
    nearestMainGateTr: 'Safâ (11), Bâbü’s-Selâm (19) & Merve (25)',
    nearestMainGateEn: 'Safa (11), Bab al-Salam (19) & Marwa (25)',
    landmarkTr: 'Sa’y koridoru boyunca uzanır; çıkışta berber ve servis alanları vardır.',
    landmarkEn: 'Runs along the Sa’y corridor with barbers and exits at Marwa.',
    lat: 21.4227,
    lng: 39.8276,
  },
  {
    min: 26,
    max: 44,
    facadeTr: 'Kuzeydoğu Cephesi (Merve – Gazze Yönü)',
    facadeEn: 'Northeast Facade (Marwa – Gazza Side)',
    nearestMainGateTr: 'Merve (25) ve El-Fetih (45) arası',
    nearestMainGateEn: 'Between Marwa (25) and Bab al-Fath (45)',
    landmarkTr: 'Kuzeydoğu avlusu, Gazze ve Süleymaniye otel çıkışlarına yakın.',
    landmarkEn: 'Northeast plaza toward Gazza & Sulaymaniyah side.',
    lat: 21.4249,
    lng: 39.8268,
  },
  {
    min: 45,
    max: 61,
    facadeTr: 'Kuzey Cephesi (El-Fetih Bölgesi)',
    facadeEn: 'North Facade (Bab al-Fath Zone)',
    nearestMainGateTr: 'El-Fetih Kapısı (Kapı 45)',
    nearestMainGateEn: 'Bab al-Fath (Gate 45)',
    landmarkTr: 'Kuzey genişletme ve Mataf üst kat geçişlerine yakındır.',
    landmarkEn: 'Close to northern expansion and upper Mataf bridges.',
    lat: 21.4245,
    lng: 39.8258,
  },
  {
    min: 62,
    max: 78,
    facadeTr: 'Kuzeybatı Cephesi (Umre Kapısı Bölgesi)',
    facadeEn: 'Northwest Facade (Bab al-Umrah Zone)',
    nearestMainGateTr: 'Umre Kapısı (Kapı 62)',
    nearestMainGateEn: 'Bab al-Umrah (Gate 62)',
    landmarkTr: 'Tavaf alanına doğrudan geçiş ve Şebike kuzey bağlantısı.',
    landmarkEn: 'Direct path to Mataf and northern Shubaikah plaza.',
    lat: 21.4239,
    lng: 39.8240,
  },
  {
    min: 79,
    max: 99,
    facadeTr: 'Batı Cephesi (Kral Fahd / Şebike)',
    facadeEn: 'West Facade (King Fahd / Shubaikah)',
    nearestMainGateTr: 'Kral Fahd Kapısı (Kapı 79)',
    nearestMainGateEn: 'King Fahd Gate (Gate 79)',
    landmarkTr: 'Engelli rampaları, İbrahim el-Halil ve Şebike otellerine çıkış.',
    landmarkEn: 'Wheelchair ramps and exits toward Shubaikah & Ibrahim al-Khalil St.',
    lat: 21.4222,
    lng: 39.8235,
  },
  {
    min: 100,
    max: 140,
    facadeTr: 'Kuzey Genişletme (Kral Abdullah Holü)',
    facadeEn: 'North Expansion (King Abdullah Hall)',
    nearestMainGateTr: 'Kral Abdullah Kapısı (Kapı 100)',
    nearestMainGateEn: 'King Abdullah Gate (Gate 100)',
    landmarkTr: 'Geniş, serin namaz holleri ve Kuzey Avlu abdesthaneleri (Bölge 8).',
    landmarkEn: 'Spacious air-conditioned prayer halls & North Wudu Block 8.',
    lat: 21.4256,
    lng: 39.8246,
  },
];

export function findHaremGateInfo(gateNo: number): HaremGateRange | null {
  if (!Number.isFinite(gateNo) || gateNo < 1 || gateNo > 140) return null;
  const n = Math.floor(gateNo);
  return HAREM_GATE_RANGES.find((r) => n >= r.min && n <= r.max) ?? null;
}
