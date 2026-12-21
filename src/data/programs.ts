export interface ItineraryDay {
  dayNumber: number;
  dateStr: string;
  city: 'Mekke' | 'Medine';
  titleTr: string;
  titleEn: string;
  activitiesTr: string[];
  activitiesEn: string[];
  isTransfer?: boolean;
  transferNoteTr?: string;
  transferNoteEn?: string;
}

export interface TripSummary {
  totalDays: number;
  startDateStr: string;
  returnDateStr: string;
  meccaRangeStr: string | null;
  medinaRangeStr: string | null;
  transferDateStr: string | null;
  transferDirectionTr: string | null;
  transferDirectionEn: string | null;
}

export interface SampleProgram {
  id: string;
  daysCount: 7 | 10;
  titleTr: string;
  titleEn: string;
  costSummaryTr: string;
  costSummaryEn: string;
  days: Array<{ day: number; city: string; planTr: string; planEn: string }>;
}

export function generateItinerary(
  startDateStr: string,
  meccaDays: number,
  medinaDays: number,
  firstCity: 'mekke' | 'medine',
  targetUmrahs: number
): ItineraryDay[] {
  const total = Math.max(1, meccaDays + medinaDays);
  const start = startDateStr ? new Date(startDateStr) : new Date();
  const baseMs = Number.isNaN(start.getTime()) ? Date.now() : start.getTime();
  const days: ItineraryDay[] = [];

  const order: Array<'Mekke' | 'Medine'> = [];
  if (firstCity === 'mekke') {
    for (let i = 0; i < meccaDays; i++) order.push('Mekke');
    for (let i = 0; i < medinaDays; i++) order.push('Medine');
  } else {
    for (let i = 0; i < medinaDays; i++) order.push('Medine');
    for (let i = 0; i < meccaDays; i++) order.push('Mekke');
  }

  let meccaCounter = 0;
  let medinaCounter = 0;
  let scheduledUmrahs = 0;

  for (let i = 0; i < total; i++) {
    const city = order[i] ?? 'Mekke';
    const prevCity = i > 0 ? order[i - 1] : null;
    const isTransferDay = prevCity !== null && prevCity !== city;
    const transferNoteTr = isTransferDay
      ? city === 'Mekke'
        ? 'Şehir Geçişi: Medine → Mekke (Zülhuleyfe’de ihram niyeti, Haramain hızlı tren / otobüs ~2,5–5 saat)'
        : 'Şehir Geçişi: Mekke → Medine (Haramain hızlı tren ~2,5 saat veya otobüs ~5 saat)'
      : undefined;
    const transferNoteEn = isTransferDay
      ? city === 'Mekke'
        ? 'City Transfer: Medina → Mecca (Ihram at Abyar Ali, Haramain train / bus ~2.5–5h)'
        : 'City Transfer: Mecca → Medina (Haramain high-speed train ~2.5h or bus ~5h)'
      : undefined;
    const d = new Date(baseMs + i * 86_400_000);
    const dateStr = d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });

    if (city === 'Mekke') {
      meccaCounter += 1;
      if (meccaCounter === 1) {
        scheduledUmrahs += 1;
        days.push({
          dayNumber: i + 1, dateStr, city,
          titleTr: isTransferDay ? 'Şehir Geçişi: Mekke’ye Varış ve 1. Umre' : 'Mekke’ye Varış ve 1. Umre',
          titleEn: isTransferDay ? 'City Transfer: Arrival in Mecca & 1st Umrah' : 'Arrival in Mecca & 1st Umrah',
          activitiesTr: ['Otele yerleşme ve kısa dinlenme', 'Mescid-i Haram’da Umre Tavafı ve Sa’y', 'Tıraş ile ihramdan çıkış ve istirahat'],
          activitiesEn: ['Hotel check-in & rest', 'Perform Umrah Tawaf & Sa’y', 'Trim hair & rest'],
          isTransfer: isTransferDay,
          transferNoteTr,
          transferNoteEn,
        });
      } else if (meccaCounter === 2) {
        days.push({
          dayNumber: i + 1, dateStr, city,
          titleTr: 'Harem İbadeti ve Nafile Tavaf', titleEn: 'Haram Worship & Nafl Tawaf',
          activitiesTr: ['Sabah namazı sonrası sakin saatte Nafile Tavaf', 'Kur’an tilaveti ve dinlenme', 'Akşam/Yatsı cemaatle Mescid-i Haram'],
          activitiesEn: ['Calm-hour Nafl Tawaf after Fajr', 'Quran recitation & rest', 'Congregational prayers at Haram'],
        });
      } else if (meccaCounter === 3) {
        days.push({
          dayNumber: i + 1, dateStr, city,
          titleTr: 'Mekke Kutsal Mekânlar Ziyareti', titleEn: 'Mecca Sacred Sites Tour',
          activitiesTr: ['Sabah serinliğinde Sevr, Arafat, Müzdelife, Mina ve Hira (Cebel-i Nur) ziyareti', 'Cennetü’l-Muallâ ve Mescid-i Cin'],
          activitiesEn: ['Early morning tour: Thawr, Arafat, Muzdalifah, Mina & Hira', 'Jannat al-Mu’alla & Masjid al-Jinn'],
        });
      } else if (scheduledUmrahs < targetUmrahs) {
        scheduledUmrahs += 1;
        days.push({
          dayNumber: i + 1, dateStr, city,
          titleTr: `Ten’îm’den ${scheduledUmrahs}. Umre`, titleEn: `Extra Umrah (#${scheduledUmrahs}) from Tan’im`,
          activitiesTr: ['Hz. Âişe (Ten’îm) Mescidinden ihrama giriş', 'Akşam serinliğinde tavaf, sa’y ve tıraş'],
          activitiesEn: ['Enter Ihram at Masjid Aisha (Tan’im)', 'Perform Umrah in cool evening hours'],
        });
      } else {
        days.push({
          dayNumber: i + 1, dateStr, city,
          titleTr: 'Tavaf, Dua ve Veda Hazırlığı', titleEn: 'Tawaf, Dua & Farewell Preparation',
          activitiesTr: ['Nafile tavaflar ve kişisel dua defterini tamamlama', 'Zemzem ve hediyelik hazırlığı'],
          activitiesEn: ['Nafl Tawaf & personal dua notebook', 'Zamzam & packing'],
        });
      }
    } else {
      medinaCounter += 1;
      if (medinaCounter === 1) {
        days.push({
          dayNumber: i + 1, dateStr, city,
          titleTr: isTransferDay ? 'Şehir Geçişi: Medine’ye Varış ve Selamlama' : 'Medine’ye Varış ve Mescid-i Nebevî Selamlama',
          titleEn: isTransferDay ? 'City Transfer: Arrival in Medina & Salam' : 'Arrival in Medina & Salam',
          activitiesTr: ['Otele yerleşme ve abdest/gusül', 'Rasûlullah’ı (s.a.s.) selamlama ve emanet selamları iletme', 'Nusuk Ravza randevusu takibi'],
          activitiesEn: ['Hotel check-in', 'Send Salam at Masjid al-Nabawi', 'Check Nusuk Rawdah permit'],
          isTransfer: isTransferDay,
          transferNoteTr,
          transferNoteEn,
        });
      } else if (medinaCounter === 2) {
        days.push({
          dayNumber: i + 1, dateStr, city,
          titleTr: 'Kuba, Uhud, Kıbleteyn ve Yedi Mescidler', titleEn: 'Quba, Uhud, Qiblatayn & Seven Mosques',
          activitiesTr: ['Otelden abdestli çıkıp Kuba Mescidinde 2 rekât namaz (umre sevabı)', 'Uhud Şehitliği, Kıbleteyn ve Hendek ziyareti', 'Cennetü’l-Bakî ziyareti'],
          activitiesEn: ['Leave with wudu for 2 rak’ahs at Quba', 'Uhud, Qiblatayn & Trench tour', 'Visit Jannat al-Baqi'],
        });
      } else {
        days.push({
          dayNumber: i + 1, dateStr, city,
          titleTr: 'Ravza, İbadet ve Veda', titleEn: 'Rawdah Worship & Farewell',
          activitiesTr: ['Mescid-i Nebevî’de beş vakit namaz ve salavat', 'Medine’ye veda (Mekke’ye geçilecekse Zülhuleyfe’de ihram)'],
          activitiesEn: ['Prayers & Salawat at Masjid al-Nabawi', 'Farewell (or Ihram at Abyar Ali if heading to Mecca)'],
        });
      }
    }
  }

  return days;
}

export function buildTripSummary(
  startDateStr: string,
  meccaDays: number,
  medinaDays: number,
  firstCity: 'mekke' | 'medine',
  lang: 'tr' | 'en' = 'tr'
): TripSummary {
  const safeMecca = Math.max(0, meccaDays);
  const safeMedina = Math.max(0, medinaDays);
  const totalDays = Math.max(1, safeMecca + safeMedina);
  const start = startDateStr ? new Date(startDateStr) : new Date();
  const baseMs = Number.isNaN(start.getTime()) ? Date.now() : start.getTime();
  const locale = lang === 'tr' ? 'tr-TR' : 'en-US';
  const fmt = (offsetDays: number) =>
    new Date(baseMs + offsetDays * 86_400_000).toLocaleDateString(locale, {
      day: 'numeric',
      month: 'short',
    });

  let meccaRangeStr: string | null = null;
  let medinaRangeStr: string | null = null;
  let transferDateStr: string | null = null;
  let transferDirectionTr: string | null = null;
  let transferDirectionEn: string | null = null;

  if (firstCity === 'mekke') {
    if (safeMecca > 0) meccaRangeStr = `${fmt(0)} – ${fmt(safeMecca - 1)}`;
    if (safeMedina > 0) {
      medinaRangeStr = `${fmt(safeMecca)} – ${fmt(safeMecca + safeMedina - 1)}`;
      if (safeMecca > 0) {
        transferDateStr = fmt(safeMecca);
        transferDirectionTr = 'Mekke → Medine';
        transferDirectionEn = 'Mecca → Medina';
      }
    }
  } else {
    if (safeMedina > 0) medinaRangeStr = `${fmt(0)} – ${fmt(safeMedina - 1)}`;
    if (safeMecca > 0) {
      meccaRangeStr = `${fmt(safeMedina)} – ${fmt(safeMedina + safeMecca - 1)}`;
      if (safeMedina > 0) {
        transferDateStr = fmt(safeMedina);
        transferDirectionTr = 'Medine → Mekke';
        transferDirectionEn = 'Medina → Mecca';
      }
    }
  }

  return {
    totalDays,
    startDateStr: fmt(0),
    returnDateStr: fmt(totalDays - 1),
    meccaRangeStr,
    medinaRangeStr,
    transferDateStr,
    transferDirectionTr,
    transferDirectionEn,
  };
}

export const SAMPLE_PROGRAMS: SampleProgram[] = [
  {
    id: 'prog-7',
    daysCount: 7,
    titleTr: 'Örnek 7 Günlük Bireysel Umre Programı (4 Mekke + 3 Medine)',
    titleEn: 'Sample 7-Day Individual Umrah Plan (4 Mecca + 3 Medina)',
    costSummaryTr: 'Tahmini kalemler: Uçak gidiş-dönüş, Suudi e-Vize, 4 gece Mekke + 3 gece Medine otel, Haramain hızlı tren (~150 SAR), yemek & ulaşım.',
    costSummaryEn: 'Main items: Return flight, Saudi e-Visa, 4n Mecca + 3n Medina hotels, Haramain train, meals & local transit.',
    days: [
      { day: 1, city: 'Medine', planTr: 'Medine’ye iniş, Mescid-i Nebevî’ye selamlama ve dinlenme.', planEn: 'Arrive Medina, Salam at Masjid al-Nabawi.' },
      { day: 2, city: 'Medine', planTr: 'Nusuk randevusuyla Ravza ziyareti, Kuba Mescidi ve Cennetü’l-Bakî.', planEn: 'Rawdah permit visit, Quba Mosque & Al-Baqi.' },
      { day: 3, city: 'Medine', planTr: 'Uhud Şehitliği, Kıbleteyn, Yedi Mescidler ve Mescid-i Nebevî’de akşam.', planEn: 'Uhud, Qiblatayn, Seven Mosques.' },
      { day: 4, city: 'Mekke', planTr: 'Zülhuleyfe’de ihram, hızlı trenle Mekke’ye geçiş ve 1. Umre.', planEn: 'Ihram at Abyar Ali, Haramain train to Mecca, 1st Umrah.' },
      { day: 5, city: 'Mekke', planTr: 'Sabah sakin saatte nafile tavaf, dinlenme ve Kur’an tilaveti.', planEn: 'Calm-hour Nafl Tawaf and rest.' },
      { day: 6, city: 'Mekke', planTr: 'Mekke ziyareti (Hira, Sevr, Arafat, Mina) ve isteğe bağlı Ten’îm umresi.', planEn: 'Mecca historical sites and optional 2nd Umrah.' },
      { day: 7, city: 'Mekke', planTr: 'Veda tavafı, Zemzem paketleme ve Cidde Havalimanı’ndan dönüş.', planEn: 'Farewell Tawaf and departure via Jeddah.' },
    ],
  },
  {
    id: 'prog-10',
    daysCount: 10,
    titleTr: 'Örnek 10 Günlük Rahat Umre Programı (6 Mekke + 4 Medine)',
    titleEn: 'Sample 10-Day Relaxed Umrah Plan (6 Mecca + 4 Medina)',
    costSummaryTr: 'Daha sakin tempo, 2 veya 3 umre, Cuma namazını hem Medine’de hem Mekke’de kılma fırsatı.',
    costSummaryEn: 'Relaxed pace with 2–3 Umrahs and Jumu’ah in both holy cities.',
    days: [
      { day: 1, city: 'Medine', planTr: 'Medine’ye varış, yerleşim ve Mescid-i Nebevî selamlama.', planEn: 'Arrive Medina and Salam.' },
      { day: 2, city: 'Medine', planTr: 'Ravza ziyareti ve Cennetü’l-Bakî.', planEn: 'Rawdah visit and Al-Baqi.' },
      { day: 3, city: 'Medine', planTr: 'Kuba Mescidi, Eris Kuyusu, Uhud ve Kıbleteyn turu.', planEn: 'Quba, Eris Well, Uhud & Qiblatayn.' },
      { day: 4, city: 'Medine', planTr: 'Medine’de serbest ibadet, Cuma veya vakit namazları ve hurma pazarı.', planEn: 'Worship day & Medina date market.' },
      { day: 5, city: 'Mekke', planTr: 'Zülhuleyfe’de ihram, Mekke’ye geçiş ve 1. Umre.', planEn: 'Ihram at Abyar Ali, travel to Mecca & 1st Umrah.' },
      { day: 6, city: 'Mekke', planTr: 'İstirahat ve sabah/gece nafile tavafları.', planEn: 'Rest and Nafl Tawafs.' },
      { day: 7, city: 'Mekke', planTr: 'Sevr, Arafat, Müzdelife, Mina ve Hira (Nur Dağı) ziyareti.', planEn: 'Mecca sacred sites excursion.' },
      { day: 8, city: 'Mekke', planTr: 'Ten’îm (Hz. Âişe) Mescidinden 2. Umre.', planEn: '2nd Umrah from Tan’im.' },
      { day: 9, city: 'Mekke', planTr: 'Mekke’de nafile ibadet, dua defteri ve alışveriş.', planEn: 'Final worship, dua book & souvenirs.' },
      { day: 10, city: 'Mekke', planTr: 'Veda tavafı ve Cidde Havalimanı’na transfer.', planEn: 'Farewell Tawaf & airport transfer.' },
    ],
  },
];
