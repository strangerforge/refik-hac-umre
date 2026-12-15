export type ChecklistTab = 'zorunlu' | 'tavsiye' | 'manevi' | 'kadin' | 'otel_cikis';

export interface ChecklistItem {
  id: string;
  tab: ChecklistTab;
  titleTr: string;
  titleEn: string;
  hintTr?: string;
}

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  // Zorunlu (12)
  { id: 'c-1', tab: 'zorunlu', titleTr: 'Pasaport (en az 6 ay geçerli)', titleEn: 'Passport (at least 6 months valid)', hintTr: 'Dönüş tarihinden itibaren en az 6 ay süre şarttır.' },
  { id: 'c-2', tab: 'zorunlu', titleTr: 'Umre / Suudi e-Vize belgesi (çıktı + telefon)', titleEn: 'Umrah / Saudi e-Visa document' },
  { id: 'c-3', tab: 'zorunlu', titleTr: 'Uçak biletleri ve otel rezervasyon belgeleri', titleEn: 'Flight tickets & hotel vouchers' },
  { id: 'c-4', tab: 'zorunlu', titleTr: 'Menenjit (ACYW-135) aşısı ve aşı kartı', titleEn: 'Meningitis vaccine & card', hintTr: 'Seyahatten en az 10 gün önce yaptırılması önerilir.' },
  { id: 'c-5', tab: 'zorunlu', titleTr: 'Seyahat sağlık sigortası belgesi', titleEn: 'Travel medical insurance' },
  { id: 'c-6', tab: 'zorunlu', titleTr: 'Nusuk hesabı açıldı ve Ravza randevusu kontrol edildi', titleEn: 'Nusuk account & Rawdah permit ready' },
  { id: 'c-7', tab: 'zorunlu', titleTr: 'Pasaport ve vize fotokopisi (2 adet) + vesikalık (4 adet)', titleEn: 'Passport photocopies (2) & photos (4)' },
  { id: 'c-8', tab: 'zorunlu', titleTr: 'İhram bezi (erkekler için en az 2 takım) ve ihram kemeri', titleEn: 'Ihram cloth (at least 2 sets for men) & belt' },
  { id: 'c-9', tab: 'zorunlu', titleTr: 'Üstü ve topuğu açık kaymaz terlik / sandalet', titleEn: 'Open-top non-slip sandals' },
  { id: 'c-10', tab: 'zorunlu', titleTr: 'Düzenli kullanılan ilaçlar ve reçeteler', titleEn: 'Prescription medications & doctor note' },
  { id: 'c-11', tab: 'zorunlu', titleTr: 'Acil durumda aranacak kişi ve kafile bilgileri', titleEn: 'Emergency contact & agency info' },
  { id: 'c-12', tab: 'zorunlu', titleTr: 'Yurt dışı çıkış harcı yatırıldı (GİB)', titleEn: 'Departure tax paid' },
  // Tavsiye (12)
  { id: 'c-13', tab: 'tavsiye', titleTr: 'Parfümsüz (kokusuz) sabun, şampuan ve ıslak mendil', titleEn: 'Fragrance-free soap, shampoo & wipes' },
  { id: 'c-14', tab: 'tavsiye', titleTr: 'İngiliz tipi (3 uçlu) priz dönüştürücü + powerbank', titleEn: 'UK 3-pin adapter & powerbank' },
  { id: 'c-15', tab: 'tavsiye', titleTr: 'Pişik kremi (kokusuz vazelin), yara bandı ve ağrı kesici', titleEn: 'Unscented petroleum jelly, band-aids & painkillers' },
  { id: 'c-16', tab: 'tavsiye', titleTr: 'Hafif ayakkabı poşeti / sırt torbası (Harem içi)', titleEn: 'Lightweight shoe bag for Haram' },
  { id: 'c-17', tab: 'tavsiye', titleTr: 'Katlanabilir seccade ve küçük tırnak makası (valizde)', titleEn: 'Pocket prayer mat & nail clipper (checked bag)' },
  { id: 'c-18', tab: 'tavsiye', titleTr: 'Güneş gözlüğü ve gölge şemsiyesi', titleEn: 'Sunglasses & sun umbrella' },
  { id: 'c-19', tab: 'tavsiye', titleTr: 'Tavaf için ince kaydırmaz çorap (ihramsız vakitlerde)', titleEn: 'Non-slip Tawaf socks (non-Ihram)' },
  { id: 'c-20', tab: 'tavsiye', titleTr: 'Suudi Riyali nakit (küçük banknot) ve yurt dışına açık kart', titleEn: 'Saudi Riyal small notes & international card' },
  // Manevi Hazırlık (6)
  { id: 'c-21', tab: 'manevi', titleTr: 'Samimi tövbe, helalleşme ve borç/emanetlerin düzenlenmesi', titleEn: 'Sincere repentance & settling rights/debts' },
  { id: 'c-22', tab: 'manevi', titleTr: 'Umre ve tavaf adımlarını yola çıkmadan gözden geçirme', titleEn: 'Review Umrah steps before departure' },
  { id: 'c-23', tab: 'manevi', titleTr: 'Aile ve dostların dua & Ravza selam listesini hazırlama', titleEn: 'Prepare family Dua & Selam list' },
  { id: 'c-24', tab: 'manevi', titleTr: 'Kalabalıkta sabır, nezaket ve tartışmama niyeti', titleEn: 'Intention for patience & kindness in crowds' },
  { id: 'c-25', tab: 'manevi', titleTr: 'Yolculuk sadakası verme ve iki rekât sefer namazı', titleEn: 'Travel charity & two rak’ahs before leaving' },
  // Kadınlara Özel (6)
  { id: 'c-26', tab: 'kadin', titleTr: 'Terletmeyen pamuklu/keten bol tesettür kıyafetleri (2–3 takım)', titleEn: 'Breathable cotton modest outfits (2–3 sets)' },
  { id: 'c-27', tab: 'kadin', titleTr: 'Kaymayan pratik başörtüsü / bone ve ekstra çorap', titleEn: 'Non-slip hijab, undercap & extra socks' },
  { id: 'c-28', tab: 'kadin', titleTr: 'Özel hâl ihtimaline karşı doktor tavsiyesi ve hijyen malzemesi', titleEn: 'Personal hygiene supplies & medical advice' },
  { id: 'c-29', tab: 'kadin', titleTr: 'Yüze değmeyen güneş siperliği (ihramda peçe yasaktır)', titleEn: 'Non-touching sun visor (niqab prohibited in Ihram)' },
  { id: 'c-30', tab: 'kadin', titleTr: 'Saç kesimi için küçük makas (valizde) ve toka', titleEn: 'Small scissors (in luggage) for hair trimming' },
  // Günlük Otelden Çıkış Kontrol Listesi (7)
  { id: 'c-31', tab: 'otel_cikis', titleTr: 'Otel oda kartı ve otel adres kartı cebimde', titleEn: 'Hotel key card & hotel address card' },
  { id: 'c-32', tab: 'otel_cikis', titleTr: 'Abdestim tam (veya yedek kokusuz mendil yanımda)', titleEn: 'Wudu ready' },
  { id: 'c-33', tab: 'otel_cikis', titleTr: 'Telefon şarjı dolu / küçük powerbank yanımda', titleEn: 'Phone charged / powerbank packed' },
  { id: 'c-34', tab: 'otel_cikis', titleTr: 'Ayakkabı koymak için hafif bez torba yanımda', titleEn: 'Shoe pouch packed' },
  { id: 'c-35', tab: 'otel_cikis', titleTr: 'İhram kemeri / güneş gözlüğü / şemsiye hazır', titleEn: 'Belt / sunglasses / umbrella ready' },
  { id: 'c-36', tab: 'otel_cikis', titleTr: 'Küçük su şişesi ve düzenli ilacım çantamda', titleEn: 'Water bottle & daily medication' },
];
