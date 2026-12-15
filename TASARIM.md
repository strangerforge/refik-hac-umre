# Refik: Hac & Umre Arkadaşı — Tasarım Belgesi

*(İngilizce adı: **Refik: Hajj & Umrah Companion**)*

## 1. Amaç ve Kapsam

Bu belge, [GEREKSINIMLER.md](GEREKSINIMLER.md) dosyasında onaylanan tüm gereksinimleri eksiksiz karşılayan, tamamen ücretsiz, reklamsız, üyeliksiz ve öncelikle internetsiz (offline-first) çalışan Android mobil uygulaması **Refik: Hac & Umre Arkadaşı**'nın mimari ve kullanım tasarımını tanımlar.

* **Hedef Kitle:** 18–50 yaş arası, bireysel veya turla hac/umre yapacak, Türkçe veya İngilizce bilen tüm kadın ve erkek kullanıcılar.
* **Temel Hedefler:** Kutsal topraklarda internet olmadan tüm ibadet, dua, harita, sayaç ve yolculuk ihtiyaçlarını tek, sade ve huzurlu bir uygulamada karşılamak; kişisel verileri yalnızca telefonda tutmak; pil tüketimini ve uygulama boyutunu düşük tutmak.
* **Kesin Sınırlar (Olmayacaklar):** Reklam, ücretli abonelik/Premium kilidi, zorunlu üyelik/giriş, kişisel verilerin sunucuya gönderilmesi, karmaşık menüler, internetsiz açılmayan temel ekranlar, gereksiz bildirimler, arka planda gizli GPS taraması, kaynaksız dini içerikler, alakasız sosyal/mağaza ekranları, internet yokken çöken sayfalar ve gereksiz telefon izinleri (rehber, SMS, arama geçmişi).

---

## 2. Seçilen Yapım Yaklaşımı

### Değerlendirilen Seçenekler
1. **Web Tabanlı Hibrit Android Uygulaması (React + TypeScript + Vite + Tailwind CSS + Capacitor → Android APK)** — **Seçilen Yaklaşım.** Bilgisayarda kurulu olan Node.js 24, Java 21 ve Android SDK 34/35 ile sıfır ek ağır kurulumla doğrudan gerçek `.apk` üretir; her ekran tarayıcıda canlı görülüp hızlıca düzenlenebilir; telefonun GPS, pusula, titreşim, ekran açık kalma, sesli okuma, kamera/dosya, bildirim ve paylaşım özelliklerine Capacitor eklentileriyle doğrudan erişir; ileride iOS sürümüne de açıktır.
2. **Yerli Android (Kotlin / Jetpack Compose):** En küçük dosya boyutunu verir ancak 30 modüllük kapsamın geliştirilmesi çok daha uzun sürer, tarayıcıda anında görsel önizleme sunmaz ve iOS için sıfırdan yeniden yazım gerektirir.
3. **Flutter:** Akıcı mobil performans sunar ancak bilgisayarda kurulu değildir ve bu projenin canlı önizleme + hızlı teslimat ihtiyacına 1. yaklaşım kadar uymaz.

### Teknik Yığın (Uygulama İçi Kararlarımız)
* **Arayüz:** React 19 + TypeScript + Vite + Tailwind CSS v4 + Lucide ikonları.
* **Android Paketleme ve Yerel Donanım Köprüsü:** Capacitor 7 (`com.refik.hacumre`) + yerel eklentiler:
  * `@capacitor/geolocation` (GPS Tavaf/Sa'y, harita, "Beni Otele Götür", "Kayboldum")
  * `@capacitor/haptics` (titreşimli zikirmatik, şavt ve Rükn-i Yemânî uyarıları)
  * `@capacitor/local-notifications` (kullanıcının açtığı vakit bazlı ezan, Ravza ve su içme hatırlatıcıları)
  * `@capacitor/filesystem` & `@capacitor/share` (PDF hatıra çıktısı, görsel dua kartı paylaşımı, belge kasası)
  * `@capacitor/camera` (kapı, otel, ayakkabı dolabı ve belge fotoğrafı çekme/seçme)
  * `@capacitor-community/keep-awake` (Tavaf ve Sa'y sırasında ekranın kararmaması)
  * `@capacitor-community/text-to-speech` (TR/EN/AR çevrimdışı sesli okuma, hız ayarlı)
* **Çevrimdışı Hesaplama ve Çıktı Kütüphaneleri:**
  * `adhan` (internet olmadan Ümmü'l-Kurâ / Diyanet namaz vakitleri, kerahat, kuşluk, teheccüd ve kıble açısı)
  * `jspdf` (Tavaf/Umre tamamlandı PDF hatıra belgesi)
  * `idb` (IndexedDB — belge kasası dosyaları, fotoğraflar, günlük ve büyük kişisel kayıtlar için yalnızca telefon içi depolama)

---

## 3. Görsel Kimlik ve Navigasyon Mimarisi

### Dil ve İçerik Kuralı (Kullanıcı Kararı)
* **Ana Dil (%100 Türkçe):** Uygulama varsayılan olarak tamamen Türkçe açılır; Arapça dua ve ayet metinleri Arapça kalır, hemen altında **Türkçe okunuşu** ve **Türkçe meali/anlamı** yer alır.
* **İsteğe Bağlı İngilizce:** Ayarlardan dil İngilizceye alındığında tüm arayüz, ibadet adımları, dualar (İngilizce okunuş ve anlamlarıyla), Kur'an meali, sözlük, harita ve tüm araçlar İngilizceye döner; Türkiye'ye özel uzun karayolu ve ilmihal detayları özet İngilizce ile desteklenir.

### Renk Paleti ve Tipografi (Kullanıcı Kararı)
* **Açık Tema:**
  * Ana zemin: Sıcak Krem (`#F7F3EA`)
  * Kart yüzeyi: Açık Fildişi (`#FFFDF9`)
  * Ana vurgu / başlık / birincil butonlar / Arapça dua kutusu: Derin Lacivert (`#0F1D3A`)
  * İkincil vurgu / oynat tuşları / ilerleme halkası / aktif etiketler: Altın Sarısı (`#D4A238`)
  * Hüküm rozetleri: Farz/Rükün (Bordo `#9B2C2C`), Vacip/Şart (Kehribar `#B45309`), Sünnet (Zümrüt `#1E6B52`), Müstehap (Gök Mavisi `#1D4ED8`)
* **Karanlık Tema:**
  * Ana zemin: Koyu Lacivert (`#0A1224`)
  * Kart yüzeyi: Gece Laciverti (`#13203B`)
  * Vurgu ve ikonlar: Parlak Altın (`#E5B44B`)
  * Metin: Kırık Beyaz (`#F4F1EA`)
* **Okunabilirlik ve Yazı Tipleri:**
  * Türkçe/İngilizce arayüz için yüksek okunaklı modern sans-serif + başlık serif uyumu; 4 kademeli yazı boyutu (`Küçük`, `Normal`, `Büyük`, `Çok Büyük`) ve Kur'an/okuma sayfalarında hızlı `- TT +` kontrolü.
  * Arapça metinler için yerel paketli **Diyanet/Osmanlı Mushafı** (`Amiri` / `Scheherazade New`) ve **IndoPak** (`Noto Nastaliq` / `IndoPak`) yazı tipi seçeneği.

### Ekran ve Menü Düzeni (Karmaşayı Önleyen 5 Sekmeli Yapı)
Tüm ekranların sağ üst köşesinde her an tek dokunuşla erişilebilen kırmızı **SOS / Kayboldum** düğmesi bulunur. Alt çubukta 5 ana sekme yer alır:

1. **Ana Sayfa:**
   * Üstte karşılama, dil/tema hızlı geçişi ve kırmızı **SOS** düğmesi.
   * **4'lü Bilgi Şeridi:** Sonraki namaz vakti + geri sayım (Kâbe saati), Mekke ve Medine sıcaklığı, güncel SAR/TRY kuru ve Hicrî tarih *(çevrimdışı veride küçük bilgi notu)*.
   * **Tek Genel Arama Çubuğu:** Tüm rehber, dua, mekân, sözlük, SSS ve araçlarda anında arama.
   * **Kaldığın Yerden Devam Et** kartı + **Yolculuk Kartı** (uçuş, otel/oda, acente bilgileri ve yolculuğa/Arefe'ye geri sayım).
   * **Hızlı Aksiyonlar:** *Tavafa Başla (Tam Umre / Sadece Nafile Tavaf)*, *Beni Otele Götür*, *Kapı & Dolap Kaydet*.
   * **Günün Duası** ve **Günün Ayeti / Sahih Hadisi** kartları (her gün tekrarsız yenilenir, tek dokunuşla görsel kart olarak paylaşılır).
2. **Rehber:**
   * Üstte mezhep (Hanefî, Şafiî, Malikî, Hanbelî), cinsiyet (Erkek/Kadın, kadınlarda özel hâl modu) seçici ve **"Sünnet & Nafileleri Göster"** sadeleştirme anahtarı.
   * 5 ayrı resimli ibadet akışı: **Umre**, **Temettu Haccı**, **Kıran Haccı**, **İfrad Haccı**, **Medine Ziyareti** — her adımda hüküm rozeti, sesli anlatım, o adımın duaları ve *"İstediğin adımdan başla"* esnekliği.
   * Bilgi Kütüphanesi kartları: **Diyanet Hac & Umre İlmihali**, **Sıkça Sorulan Sorular** (Din İşleri Yüksek Kurulu), **İhram Yasakları & "İhramım Bozuldu mu?"**, **Kurban (Hedy/Ceza) Hükümleri**, **Mikat Mahalleri**, **90+ Terimler Sözlüğü**, **Umre Sonrası Rehberi**.
3. **Menü (Ortadaki Yükseltilmiş Altın/Lacivert Düğme — "Tüm Özellikler"):**
   * 30 özelliğin tamamını 5 temiz kategori altında tek ekranda sunar:
     * *İbadet ve Sayaçlar:* Tavaf & Sa'y Sayacı, Sadece Nafile Tavaf, Yolculuk Geçmişim, Namaz Vakitleri & Kıble.
     * *Dualar ve Kur'an:* Dualar, Kur'an-ı Kerim, Esmâ-ül Hüsnâ, Zikirmatik, Kişisel Dua & Selam Defteri, Favoriler.
     * *Harita ve Saha:* Çevrimdışı Mekke/Medine Haritası, 47 Siyer Mekânı, Beni Otele Götür, Kapı/Otel/Dolap Kaydedici, Sakin Saatler & Su Hatırlatıcısı.
     * *Yolculuk ve Hazırlık:* Hazırlık Listeleri & Otel Çıkış Listesi, Seyahat Planlayıcı & 7/10 Günlük Örnek Programlar, Çevrimdışı Belge Kasası, Çoklu Para Birimli Bütçe & Kur Çevirici, Umre Günlüğü, Ravza Randevu Hatırlatıcı, Karayolu & Otopark Rehberi, Faydalı Resmî Bağlantılar.
     * *İletişim ve Yardımcılar:* Arapça Konuşma Kartları & Canlı Çeviri, Soru-Cevap Asistanı, Aile Kodu & Kafile/Topluluk, Suudi eSIM Rehberi, Ayarlar.
4. **Dualar:**
   * Üstte tek dokunuşla **`Umre | Hac`** sekme geçişi, arama, Favoriler filtresi.
   * Arapça mushaf metni, okunuşu, anlamı, kaynak notu, hız ayarlı sesli dinleme (hem Arapça hem anlamı) ve her şavta kişisel dua ekleme.
   * Alt kısayollar: **Kur'an-ı Kerim**, **Esmâ-ül Hüsnâ (99 İsim)** ve **Zikirmatik** (33'lü tesbihat, serbest, 99 isim sıralı).
5. **Harita:**
   * Üstte **`Mekke | Medine | 47 Siyer Mekânı`** geçişi.
   * Hızlı kategori filtreleri: **Kapılar**, **Kadın WC**, **Abdest**, **Zemzem**, **Sağlık**, **Otobüs**, **Market/Yemek**, **Otopark**.
   * Tek tuşla **"Beni Otele Götür"** yön oku + mesafe ve **Kapı/Dolap Fotoğraf+Konum Kaydedici**.

---

## 4. Çekirdek Modüllerin Çalışma Mantığı (Mimari Kararlarımız)

### 4.1. GPS + Adım + Elle + Tesbih Tavaf ve Sa'y Sayacı
* **İhram Güvenlik Şeridi:** Aktif umrede ihram aşamasındayken ekranın en üstünde tek dokunuşla açılan *"İhramdasınız — İhram Yasakları"* şeridi ve altta 4 maddelik *"Mutlaka Yapılmalı"* özeti görünür.
* **Otomatik GPS Sayım Algoritması (Çevrimdışı):**
  * **Tavaf:** Kâbe merkez koordinatı (`21.422487, 39.826206`) etrafında kullanıcının saat yönünün tersine kümülatif açısal taramasını ölçer (`360° = 1 şavt`). Hacerülesved hizasından başlangıç/tur tamamlama, Rükn-i Yemânî bölgesine (`~225°–270°`) gelindiğinde titreşim ve dua uyarısı üretir. Yalnızca `accuracy <= 35m` ölçümlerini kabul eder; kullanıcı hareketsiz kaldığında otomatik mola algılar.
  * **Sa'y:** Safa (`21.4216, 39.8273`) ve Merve (`21.4252, 39.8271`) uç bölgeleri arasındaki her geçişi yön okuyla (`Safa → Merve`, `Merve → Safa`) ve hedefe kalan metreyle sayar.
  * **Kapalı Alan GPS Zayıflığı ve Adım Sayımı (Teknik Kararımız):** Mescid-i Haram'ın kapalı katlarında ve Mes'a koridorunda GPS doğruluğu `35m` üstüne çıktığında sayaç kullanıcıyı nazikçe uyarır; cihaz adım sensörü (`ACTIVITY_RECOGNITION`) ile adım/mesafe takibini sürdürür ve tek dokunuşla **Elle Sayaç (`+1 Şavt / Geri Al`)** veya **7 Boncuklu Dikey Tavaf Tesbihi** kullanımına kesintisiz geçiş sağlar. Aktif oturum açıkken ön plan konum takibi kullanılır; oturum kapatıldığında arka planda sıfır GPS çalışır.
  * **Evde / Uzakta Test ve Yedek Modlar:** Mekke dışındayken kullanıcı isterse anında **Elle Sayaç**, **7 Boncuklu Dikey Tavaf Tesbihi** veya **Simülasyon/Demo Modu** ile sayacı test edebilir.
* **2B ve 3B Görünüm:** Hafif, pil dostu etkileşimli 2B Mataf/Mes'a vektör haritası ve parmakla çevrilebilen 3B Kâbe görünümü (Üstten / Yandan kamera açısı).
* **Mola, Kişisel Dua, Özet ve PDF:** *"Abdestim bozuldu"* düğmesi oturumu güvenle dondurur; her şavtta hazır duanın yanında kullanıcının eklediği özel dua da görünür; 7. şavt sonunda *"Elhamdülillah, Tamamlandı"* özet modalı açılır, oturum **Yolculuk Geçmişim**'e kaydedilir ve tek dokunuşla **PDF** oluşturulur veya paylaşılır.

### 4.2. Çevrimdışı Harita, 47 Siyer Mekânı ve "Beni Otele Götür"
* **Çevrimdışı Vektör Harita (Teknik Kararımız):** Mescid-i Haram (kapılar ve önemli noktalar), Mescid-i Nebevî çevresi ve Batı Arabistan (Mekke–Medine–Bedir–Hayber–Taif–Hendek–Hicret yolu 47 siyer noktası) APK içine gömülü hafif GeoJSON/SVG koordinatlı şematik vektör katmanı olarak gelir (~1–2 MB); uçak modunda eksiksiz yakınlaştırma, filtreleme, pusula yön oku ve canlı GPS mavi noktası çalışır. İnternet varsa isteğe bağlı OpenStreetMap sokak haritası katmanı da açılabilir.
* **47 Siyer Mekânı:** Her mekânın sayfasında *"Bu yazıdaki konular"* içindekiler listesi, alt başlıklara atlama, kaynak notu ve hız ayarlı sesli anlatım yer alır.
* **Beni Otele Götür & Kapı/Dolap Kaydedici:** Kullanıcının kaydettiği otel, kapı veya ayakkabı dolabı (fotoğraf + not + GPS koordinatı) yerel olarak saklanır; internet yokken pusula oku + kuş uçuşu/tahmini yürüyüş mesafesi ile yön gösterir.

### 4.3. Sesli Okuma, Tam Kur'an-ı Kerim ve İçerik Paketi
* **Gömülü Temel Dua Sesleri + Çevrimdışı TTS (Kullanıcı Kararı: 2-B):** Telbiye, ihram/umre niyeti, Kâbe ilk görüş, 1.–7. tavaf şavtları, Rükn-i Yemânî–Hacerülesved arası, Safa–Merve sa'y ve zemzem gibi çekirdek dualar sıkıştırılmış ses dosyası (Opus/MP3) olarak APK içine gömülür; böylece uçak modunda ve ek ayar gerektirmeden her Android telefonda kesin çalar. Uzun adım anlatımları, mekân tarihçeleri, dua anlamları ve konuşma kartları ise cihaz içi çevrimdışı ses motoru (`@capacitor-community/text-to-speech`, `0.75x–1.5x` hız ayarlı) ile dinlenir.
* **İçerik Kaynakları ve İllüstrasyonlar (Teknik Kararımız):** Telif ihlali yapmadan Diyanet kaynaklarını referans gösteren özgün derlenmiş fıkıh/ilmihal/SSS/sözlük/siyer içerikleri, açık lisanslı Tam Kur'an-ı Kerim (114 sure, 6236 ayet — Arapça mushaf + TR/EN meal; IndoPak görünümü yerel Nastaliq/IndoPak yazı tipiyle), 194+ dua, 99 Esmâ-ül Hüsnâ, 4 mezhepli 5 ibadet akışı, 7/10 günlük programlar, karayolu 11 aşamalı rota & otopark verileri ve ibadet adımları için özel sade SVG illüstrasyonlar APK içine gömülür *(hedef toplam APK boyutu: `< 55 MB`)*.

### 4.4. Namaz Vakitleri, Kıble ve Bildirimler
* **Astronomik Hesaplama:** `adhan` kütüphanesi ile cihaz içinde internetsiz hesaplanır; Mekke/Medine veya GPS/seçili şehir için 5 vakit + Güneş + Kerahat + Kuşluk + Teheccüd vakitleri çıkarılır ve *"Çevrimdışı astronomik hesap"* notu gösterilir.
* **Kıble Pusulası:** Telefonun yön sensörüyle canlı çalışır; GPS yoksa 325+ şehirlik yerel listeden elle şehir seçilerek uçakta/şebekesiz yerde de çalışır.
* **İsteğe Bağlı Bildirimler:** Varsayılan olarak kullanıcı onaylamadan hiçbir bildirim gönderilmez; kullanıcı açtığında her namaz vakti için ayrı ayrı `Sesli / Sessiz / Kapalı`, ayrıca Ravza randevusu ve sıcak havada su içme hatırlatıcıları yerel bildirim olarak kurulur.

### 4.5. SOS / "Kayboldum" ve Kişisel Veri Kasası
* **Tek Ekran SOS & Kayboldum:** (1) Anlık GPS konumunu SMS/WhatsApp ile acil kişiye tek dokunuşla gönderme, (2) görevliye tam ekran gösterilebilen 3 dilli (Arapça, İngilizce, Türkçe) acil kimlik kartı (ad, otel, kan grubu, acil telefon), (3) tek dokunuşla aranabilen Suudi Arabistan (`911`, `937`, `993`, `998`, `920004166`) ve Diyanet/Konsolosluk numaraları.
* **Çevrimdışı Belge Kasası ve Kişisel Defterler:** Pasaport, vize, uçak bileti, otel, Nusuk QR görüntü/PDF kayıtları, kişisel dua defteri, Ravza selam listesi ve Umre Günlüğü yalnızca cihazın yerel depolamasında (`IndexedDB`) tutulur; hiçbir sunucuya yüklenmez.

### 4.6. Dış Servis Gerektiren 4 Özelliğin Çevrimdışı-Öncelikli Tasarımı
`GEREKSINIMLER.md` kurallarına (üyeliksiz, ücretsiz, veri sunucuya gönderilmez, internetsiz alternatif şartı) tam uyum için:
1. **Yapay Zekâ Asistanı:** Varsayılan olarak uygulama içi tüm fıkıh, ilmihal, SSS, ihram yasakları ve sözlük içeriğinde doğal dille çalışan **Çevrimdışı Akıllı Soru-Cevap Asistanı** anında yanıt verir; kullanıcı isterse Ayarlar'dan kendi kişisel yapay zekâ API anahtarını girip internet varken çevrimiçi asistanı da etkinleştirebilir.
2. **Canlı Arapça Çeviri (Teknik Kararımız):** İnternet yokken (veya her zaman tek dokunuşla) büyük yazılı ve sesli **Çevrimdışı Arapça Konuşma Kartları ve Acil Sözlük** çalışır; internet varken yalnızca kullanıcı mikrofon düğmesine bastığında istenen ses tanıma izniyle (`RECORD_AUDIO`) kullanıcının kişisel BYOK yapay zekâ anahtarı üzerinden anlık çeviri yapılır veya anahtar girilmemişse tek dokunuşla Google Çeviri'ye/çevrimdışı kartlara yönlendirilir.
3. **Aile Kodu / Kafile / Topluluk / Manevi Yarış (Kullanıcı Kararı: 1-A, Tamamen Sunucusuz):** Hiçbir veri dış sunucuya gönderilmeden çalışır; **Aile Kodu** ile oluşturulan kısa grup kodu ve konum/buluşma noktası kartı WhatsApp veya SMS üzerinden aile üyeleriyle paylaşılır ve gelen konum kodu haritada aile/buluşma pini olarak işaretlenir; **Topluluk** bölümünde yerel gezi/taksi paylaşım planı oluşturup kafileye metin olarak paylaşma aracı yer alır; **Manevi Yarış** bölümünde kişisel umre/tavaf hedefleri, rozetler ve aileyle paylaşılabilir başarı kartı bulunur.
4. **Suudi Arabistan eSIM:** Uygulama içi satış/ödeme yasağına uygun olarak, Suudi Arabistan eSIM rehberi, popüler paket karşılaştırması, adım adım QR kurulum anlatımı ve güvenilir sağlayıcıların resmî sayfalarına dış bağlantı yönlendirmesi sunulur.

### 4.7. Canlı Hava Durumu ve Döviz Kuru
* İnternet varken ücretsiz açık servislerden (hava durumu ve döviz kuru) tek dokunuşla veya açılışta güncellenir ve yerel olarak önbelleklenir; internet yokken son kayıtlı veriler (ve bütçe planlayıcıda kullanıcının elle düzenleyebileceği kur) *"Çevrimdışı / son kayıtlı veri"* notuyla sorunsuz çalışır.

---

## 5. Uygulayıcıya (Builder) Bırakılan Teknik Detaylar

* Proje klasör yapısı (`src/data`, `src/features`, `src/components`, `src/services`, `src/i18n`, `android/`), durum yönetimi (React Context / Zustand), bileşen bölünmesi ve birim/uçtan uca test dosyalarının organizasyonu.
* Kur'an JSON dosyasının paketleme sırasında optimize edilip sure bazlı hızlı yüklenmesi.
* Android Gradle imza/release APK yapılandırması (`ANDROID_HOME=<ANDROID_SDK_PATH>`, `JAVA_HOME` JDK 21) ve minimum izin bildirimi (`AndroidManifest.xml`'de yalnızca `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `ACTIVITY_RECOGNITION`, `VIBRATE`, `WAKE_LOCK`, `POST_NOTIFICATIONS`, `SCHEDULE_EXACT_ALARM`, `RECORD_AUDIO` — yalnızca mikrofon düğmesine basılınca istenir —, `INTERNET`, `ACCESS_NETWORK_STATE`, kamera/dosya seçici; kesinlikle rehber/SMS/arama kaydı izni yok).

---

## 6. Aşamalı İnşa ve Doğrulama Planı (Özet)

1. **Aşama 1 — İskelet, Tasarım Sistemi, Dil ve Ana Ekran:** React + Vite + Tailwind + Capacitor kurulumu, Lacivert–Krem–Altın açık/karanlık tema, TR/EN dil sistemi, 5 sekmeli navigasyon, Tüm Özellikler Menüsü, Ana Ekran (4'lü şerit, genel arama, günün duası/ayeti, yolculuk kartı) ve ilk çalışan `.apk` derleme doğrulaması.
2. **Aşama 2 — İbadet Çekirdeği & GPS Tavaf/Sa'y Sayacı:** 5 ibadet rehberi (4 mezhep, Farz/Vacip/Sünnet anahtarı), GPS + adım + elle + 7 boncuklu dikey tesbih Tavaf/Sa'y sayacı, 2B/3B görünüm, mola, kişisel şavt duası, süre tablosu, Tamamlandı özeti + PDF ve Yolculuk Geçmişim.
3. **Aşama 3 — Manevi Kütüphane, Kur'an ve Sesli Okuma:** Umre|Hac Dualar, hız ayarlı sesli dinleme, Tam Kur'an-ı Kerim (Mushaf/IndoPak, `- TT +`), Esmâ-ül Hüsnâ, Zikirmatik, Diyanet İlmihali, SSS, İhram Yasakları/"Bozuldu mu?", Kurban Hükümleri, 90+ Sözlük, Mikat ve Umre Sonrası.
4. **Aşama 4 — Çevrimdışı Harita, 47 Siyer Mekânı, Vakitler ve SOS:** Mekke/Medine vektör haritası + filtreler, 47 siyer mekânı + sesli tarihçe, Beni Otele Götür, Kapı/Dolap kaydedici, Çevrimdışı Namaz Vakitleri & Kıble & Bildirimler, SOS/"Kayboldum" & 3 dilli Acil Kimlik Kartı.
5. **Aşama 5 — Yolculuk, Kişisel Araçlar ve Çevrimdışı Yedekli Servisler:** Hazırlık & Otel Çıkış listeleri, Seyahat Planlayıcı & 7/10 günlük programlar, Belge Kasası, Dua/Selam Defteri, Günlük, Çoklu Para Birimli Bütçe & Kur, Karayolu & Otopark, Arapça Konuşma Kartları & Canlı Çeviri, Soru-Cevap Asistanı, Aile Kodu/Topluluk/Manevi Yarış, eSIM Rehberi, Sakin Saatler & Su Hatırlatıcısı, Resmî Bağlantılar.
6. **Aşama 6 — Kapsamlı Test ve Final APK:** Tüm `Bitti ne demek` kriterlerinin (uçak modu testi, TR/EN, açık/karanlık tema, sayaç/PDF, ses/SOS, sıfır hata/boş sayfa) doğrulanması ve final `Refik-Hac-Umre-Arkadasi.apk` çıktısının teslimi.
