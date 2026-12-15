export interface RoadTripStage {
  step: number;
  tag: string;
  titleTr: string;
  titleEn: string;
  kmFromPrev: number;
  detailTr: string;
  tipTr: string;
}

export interface ParkingLotInfo {
  id: string;
  city: 'mekke' | 'medine';
  name: string;
  free: boolean;
  caravanOk: boolean;
  distanceNoteTr: string;
  shuttleNoteTr: string;
}

export const ROAD_TRIP_STAGES: RoadTripStage[] = [
  { step: 1, tag: 'Hazırlık', titleTr: 'Türkiye Çıkışı (Gaziantep / Hatay / Kilis)', titleEn: 'Turkey Departure Border', kmFromPrev: 0, detailTr: 'Yurt dışı çıkış harcı, araç ruhsatı (sahibi veya noter vekâleti), triptik/gümrük belgeleri ve uluslararası sigorta kontrolü.', tipTr: 'Tüm evrakların 2’şer fotokopisini ve dijital kopyasını Belge Kasası’na kaydedin.' },
  { step: 2, tag: 'Sınır', titleTr: 'Cilvegözü / Öncüpınar Sınır Geçişi', titleEn: 'Turkey–Syria Border Crossing', kmFromPrev: 90, detailTr: 'Araç çıkış kaydı, X-Ray kontrolü ve pasaport işlemleri.', tipTr: 'Sabah erken saatlerde sınırda olmak bekleme süresini azaltır.' },
  { step: 3, tag: 'Transit', titleTr: 'Halep – İdlib – Hama – Humus (M5 Otoyolu)', titleEn: 'Aleppo – Hama – Homs M5 Corridor', kmFromPrev: 250, detailTr: 'Tarihî İpek Yolu hattından güneye iniş.', tipTr: 'Gündüz sürüşü tercih edin; kontrol noktalarında pasaportları hazır tutun.' },
  { step: 4, tag: 'Durak', titleTr: 'Şam Çevresi ve Emevi Camii Ziyaret İmkânı', titleEn: 'Damascus Transit / Umayyad Mosque', kmFromPrev: 165, detailTr: 'Güzergâh üzerinde mola ve yakıt ikmali.', tipTr: 'Yakıtı yarım deponun altına düşmeden doldurun.' },
  { step: 5, tag: 'Sınır', titleTr: 'Nasib / Cabir (Suriye – Ürdün) Sınırı', titleEn: 'Nasib / Jaber Border (Syria–Jordan)', kmFromPrev: 110, detailTr: 'Ürdün araç sigortası (Yeşil Kart geçerliliği kontrolü) ve transit giriş.', tipTr: 'Ürdün Dinarı (JOD) veya küçük USD nakit bulundurun.' },
  { step: 6, tag: 'Konaklama', titleTr: 'Amman (Ürdün) Dinlenme Durağı', titleEn: 'Amman Rest Stop (Jordan)', kmFromPrev: 95, detailTr: 'Uzun yol sonrası konaklama, araç lastik ve su kontrolü.', tipTr: 'Ashâb-ı Kehf mağarası Amman çevresinde ziyaret edilebilir.' },
  { step: 7, tag: 'Transit', titleTr: 'Amman – Maan – Müdevvere Çöl Hattı', titleEn: 'Amman – Maan – Mudawwara Highway', kmFromPrev: 320, detailTr: 'Çöl otoyolu; geniş mesafeler boyunca düzenli yakıt ve su stoğu şarttır.', tipTr: 'Araçta en az 20 litre yedek içme suyu, kompresör ve lastik tamir kiti bulunsun.' },
  { step: 8, tag: 'Sınır', titleTr: 'Halet Ammar (Ürdün – Suudi Arabistan) Sınırı', titleEn: 'Halat Ammar (Jordan–KSA Border)', kmFromPrev: 115, detailTr: 'Suudi e-Vize kontrolü, parmak izi, araç geçici ithal kaydı ve zorunlu Suudi araç sigortası.', tipTr: 'Sınırda geçerli Suudi araç sigortasını (Najm/Tawuniya) çevrimiçi veya gişeden kestirin.' },
  { step: 9, tag: 'Suudi Arabistan', titleTr: 'Tebük – Hayber – Medine Otoyolu', titleEn: 'Tabuk – Khaybar – Medina Highway', kmFromPrev: 680, detailTr: 'Tebük’te mola sonrası Peygamber şehrine uzanan konforlu bölünmüş yol.', tipTr: 'Hız kameralarına (Saher) ve çöl rüzgârlarına dikkat edin.' },
  { step: 10, tag: 'Medine', titleTr: 'Medine-i Münevvere Ziyareti ve Zülhuleyfe Mikatı', titleEn: 'Medina Stay & Dhul-Hulayfah Miqat', kmFromPrev: 25, detailTr: 'Mescid-i Nebevî ziyareti sonrası Mekke’ye geçerken Zülhuleyfe’de ihrama giriş.', tipTr: 'Karavan ve özel araçlar için çevre otoparklarını kullanın.' },
  { step: 11, tag: 'Mekke', titleTr: 'Mekke Varışı ve Çevre Otoparkları (Kudai / Rusaifa)', titleEn: 'Mecca Arrival & Park-and-Ride', kmFromPrev: 440, detailTr: 'Harem merkezine özel araçla girilmez; Kudai veya Rusaifa otoparkına park edip ring servisiyle Mescid-i Haram’a geçilir.', tipTr: 'Otopark bölüm numarasını mutlaka Kapı/Dolap Kaydedici’ye fotoğraflayın!' },
];

export const PARKING_LOTS: ParkingLotInfo[] = [
  { id: 'pk-1', city: 'mekke', name: 'Kudai Otoparkı (Kudai Parking)', free: true, caravanOk: true, distanceNoteTr: 'Mescid-i Haram’a ~3,5 km güneyde.', shuttleNoteTr: 'Ücretsiz / sık ring otobüsleriyle 10–15 dakikada Harem’e ulaşım; karavan için en uygun alanlardan biridir.' },
  { id: 'pk-2', city: 'mekke', name: 'Rusaifa Otoparkı', free: true, caravanOk: true, distanceNoteTr: 'Haramain hızlı tren istasyonu yakınında.', shuttleNoteTr: 'Yüksek kapasiteli; taksi ve belediye otobüsleriyle Harem’e bağlantı.' },
  { id: 'pk-3', city: 'mekke', name: 'El-Şişe (Al Shisha) Otopark Bölgesi', free: true, caravanOk: false, distanceNoteTr: 'Mina / Aziziyye yönünde.', shuttleNoteTr: 'Yoğun sezonlarda ring servisleri çalışır.' },
  { id: 'pk-4', city: 'medine', name: 'Mescid-i Nebevî Yeraltı Otoparkı (Giriş 4–7)', free: false, caravanOk: false, distanceNoteTr: 'Doğrudan Mescid-i Nebevî avlusunun altında.', shuttleNoteTr: 'Saatlik ücretlidir; asansörle doğrudan avluya çıkılır (yükseklik sınırına dikkat).' },
  { id: 'pk-5', city: 'medine', name: 'Kuba & Çevre Açık Otoparkları', free: true, caravanOk: true, distanceNoteTr: 'Kuba Mescidi ve çevre bulvar üzerinde.', shuttleNoteTr: 'Karavan ve büyük araçlar için açık alan; Mescid-i Nebevî’ye yürüyüş yolu veya taksiyle 5–10 dk.' },
];
