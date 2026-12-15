export interface EsimProviderGuide {
  id: string;
  name: string;
  typeTr: string;
  noteTr: string;
  noteEn: string;
  url: string;
}

export const ESIM_PROVIDERS: EsimProviderGuide[] = [
  { id: 'es-1', name: 'STC (Suudi Yerel Operatör — eSIM)', typeTr: 'Yerel Suudi Hattı', noteTr: 'Mekke ve Medine’de en güçlü çekim; Cidde/Medine havalimanından veya resmî STC uygulamasından alınabilir.', noteEn: 'Strongest local KSA coverage via official STC app/kiosk.', url: 'https://www.stc.com.sa/' },
  { id: 'es-2', name: 'Mobily (Suudi Yerel Operatör — eSIM)', typeTr: 'Yerel Suudi Hattı', noteTr: 'Umreciler için yaygın ekonomik internet paketleri sunar.', noteEn: 'Popular local Saudi data packages for pilgrims.', url: 'https://www.mobily.com.sa/' },
  { id: 'es-3', name: 'Airalo (Suudi Arabistan eSIM)', typeTr: 'Uluslararası Veri eSIM', noteTr: 'Yola çıkmadan QR kod ile kurulur; yalnızca internet içindir (WhatsApp/FaceTime çalışır).', noteEn: 'Data-only eSIM installable via QR before departure.', url: 'https://www.airalo.com/' },
  { id: 'es-4', name: 'Holafly (Sınırsız Veri eSIM)', typeTr: 'Sınırsız Veri eSIM', noteTr: 'Sınırsız internet isteyenler için yaygın eSIM sağlayıcısı.', noteEn: 'Unlimited data travel eSIM option.', url: 'https://esim.holafly.com/' },
];
