export interface OfficialLink {
  id: string;
  titleTr: string;
  titleEn: string;
  url: string;
  descTr: string;
  descEn: string;
}

export const OFFICIAL_LINKS: OfficialLink[] = [
  { id: 'ol-1', titleTr: 'Nusuk (Resmî Suudi Umre & Ravza Platformu)', titleEn: 'Nusuk Official Platform', url: 'https://www.nusuk.sa/', descTr: 'Ravza-i Mutahhara randevusu ve resmî umre izinleri.', descEn: 'Official Rawdah permits and Umrah services.' },
  { id: 'ol-2', titleTr: 'Suudi Arabistan Resmî e-Vize Portalı', titleEn: 'Saudi Official e-Visa Portal', url: 'https://visa.visitsaudi.com/', descTr: 'Bireysel turist/umre e-vize başvurusu.', descEn: 'Official Saudi e-Visa application.' },
  { id: 'ol-3', titleTr: 'GİB Dijital Vergi Dairesi (Yurt Dışı Çıkış Harcı)', titleEn: 'Turkish Departure Tax (GIB)', url: 'https://dijital.gib.gov.tr/', descTr: 'Türkiye yurt dışı çıkış harcını çevrimiçi ödeme.', descEn: 'Pay Turkish departure fee online.' },
  { id: 'ol-4', titleTr: 'Diyanet İşleri Başkanlığı — Hac ve Umre', titleEn: 'Diyanet Hajj & Umrah Directorate', url: 'https://hac.gov.tr/', descTr: 'Resmî duyurular, kura ve dini rehberlik.', descEn: 'Official guidance and announcements.' },
  { id: 'ol-5', titleTr: 'Din İşleri Yüksek Kurulu (Fetva Hattı)', titleEn: 'High Council of Religious Affairs', url: 'https://kurul.diyanet.gov.tr/', descTr: 'Güncel fıkıh kararları ve soru-cevap.', descEn: 'Official fiqh rulings and Q&A.' },
  { id: 'ol-6', titleTr: 'Haramain Hızlı Tren Biletleri (Mekke ↔ Medine ↔ Cidde)', titleEn: 'Haramain High-Speed Railway', url: 'https://sar.hhr.sa/', descTr: 'Cidde–Mekke–Medine arası resmî hızlı tren bileti.', descEn: 'Official train tickets between Jeddah, Mecca & Medina.' },
  { id: 'ol-7', titleTr: 'T.C. Cidde Başkonsolosluğu / Riyad Büyükelçiliği', titleEn: 'Turkish Consulate Jeddah', url: 'https://cidde-bk.mfa.gov.tr/', descTr: 'Pasaport kaybı ve konsolosluk destek bilgileri.', descEn: 'Consular emergency and passport assistance.' },
];
