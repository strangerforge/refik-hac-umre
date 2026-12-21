# Refik: Hac & Umre Arkadaşı — Kurulum ve Kullanım Rehberi

Bu rehber, teknik bilgiye ihtiyaç duymadan **Refik: Hac & Umre Arkadaşı** uygulamasını telefonunuza kurmanız, internet olmadan kullanmanız ve isteğe bağlı ücretsiz yapay zekâ özelliğini açmanız için sade bir dille hazırlanmıştır.

---

## 1. Android Telefona APK Olarak Kurma

Google Play hesabı veya herhangi bir ücret gerekmez.

1. **Dosyayı indirin:**
   - [Refik Android APK İndir](https://github.com/strangerforge/refik-hac-umre/releases/latest/download/Refik-Hac-Umre-Arkadasi.apk) bağlantısından `Refik-Hac-Umre-Arkadasi.apk` dosyasını telefonunuza indirin.
2. **Dosyayı açın:**
   - Telefonunuzdaki **Dosyalarım / Dosya Yöneticisi** uygulamasına girip **İndirilenler** klasöründeki APK dosyasına dokunun.
3. **"Bilinmeyen uygulamalara izin ver" adımını onaylayın:**
   - Telefon *"Bu kaynaktan uygulama yüklemeye izin verilmiyor"* uyarısı gösterirse **Ayarlar** düğmesine dokunun, **"Bu kaynaktan izin ver"** anahtarını açın, geri dönüp **Yükle** deyin.
4. **Başlatın:**
   - Üyelik, e-posta veya şifre sorulmaz. Uygulama doğrudan kullanıma hazır açılır.
5. **İzinler (isteğe bağlı):**
   - Tavaf/Sa'y sayacı, harita mesafe ölçümü ve kıble pusulası için konum izni istendiğinde **"Uygulamayı kullanırken"** seçeneğini onaylamanız yeterlidir.

> **Otomatik Güncelleme (OTA):** Uygulama kurulduktan sonra yeni sürümler internet varken arka planda otomatik kontrol edilir; çoğu güncellemede eski APK'yı silip yeniden kurmanıza gerek kalmaz.

---

## 2. Tarayıcıdan Uygulama Gibi Yükleme (PWA — Android / iPhone / Bilgisayar)

APK kurmak istemezseniz veya iPhone kullanıyorsanız [tavaf.vercel.app](https://tavaf.vercel.app) adresinden doğrudan ana ekranınıza ekleyebilirsiniz:

- **Android (Chrome):** Sağ üstteki **⋮** menüsüne dokunup **"Uygulamayı yükle"** veya **"Ana ekrana ekle"** seçeneğini seçin.
- **iPhone / iPad (Safari):** Alttaki **Paylaş** simgesine dokunup **"Ana Ekrana Ekle"** seçeneğini seçin.

---

## 3. İnternetsiz Çalışan Özellikler

Kurulumdan sonra **uçak modunda bile** şu temel özellikler kesintisiz çalışır:

- **Adım Adım Umre & Hac Rehberi:** Diyanet esaslı 4 mezhep (Hanefî, Şâfiî, Mâlikî, Hanbelî) notları, kadınlara özel hâl modu, mikat ve ihram yasakları.
- **Tavaf & Sa'y Sayacı (2B / Döndürülebilir 3B Kâbe):** Parmakla 360° çevrilebilir 3B Kâbe, GPS + elle sayım, 7 boncuklu tesbih, abdest molası, Rükn-i Yemânî titreşim uyarısı ve şavt duaları.
- **Dualar ve Çevrimdışı Kur'an-ı Kerim:** 114 sure / 6.236 ayet, 194+ dua (Arapça aslı, Türkçe okunuşu, anlamı) ve 13 gömülü Arapça dua sesi.
- **Namaz Vakitleri & Kıble Pusulası:** 325+ şehir için çevrimdışı namaz vakitleri ve sensör destekli kıble pusulası.
- **Çevrimdışı Harita, Otel Yön Bulucu & 47 Siyer Mekânı:** Arama kutusu, renkli işaret açıklamaları, hazır Mekke/Medine otel bölgesi şablonları ve kapı/ayakkabılık fotoğraf kaydı. *(İnternet varken tek dokunuşla **"Oraya Git"** düğmesi Google Haritalar'da yol tarifini hazır açar.)*
- **Acil Durum (SOS) ve Seyahat Araçları:** 3 dilli (TR/EN/AR) acil kimlik kartı, Suudi acil numaraları (`911`, `937`, `993`, `998`), hazırlık listesi, bütçe ve çevrimdışı soru-cevap asistanı.

---

## 4. İsteğe Bağlı Ücretsiz Yapay Zekâ (Google Gemini API)

İnternet varken serbest sorularınıza yanıt almak veya canlı Arapça–Türkçe çeviri yapmak isterseniz ücretsiz bir Google Gemini anahtarı ekleyebilirsiniz:

1. [aistudio.google.com/apikey](https://aistudio.google.com/apikey) adresine girip Google hesabınızla ücretsiz bir API anahtarı oluşturun ve kopyalayın.
2. Refik içinde **Ayarlar → İsteğe Bağlı Yapay Zekâ Anahtarı** bölümüne gidin.
3. Anahtarı **Google Gemini API Anahtarı** kutusuna yapıştırın (isterseniz sağlayıcıyı **"Gemini (Ücretsiz)"** seçebilirsiniz).

> **Gizlilik Notu:** Anahtarınız yalnızca kendi telefonunuzda saklanır, hiçbir sunucuya gönderilmez. İnternet veya anahtar yokken uygulama otomatik olarak çevrimdışı Diyanet soru-cevap kütüphanesini ve hazır Arapça konuşma kartlarını kullanır.

---

## 5. Sık Karşılaşılan Durumlar ve İpuçları

- **Arapça sesli okuma çıkmıyorsa:**
  13 gömülü dua sesi indirme gerektirmeden çalışır. Diğer metinler telefonunuzun yerleşik ses motorunu (TTS) kullanır. Arapça ses eksikse telefonunuzda:
  **Ayarlar → Genel Yönetim (veya Sistem) → Metin Okuma Çıkışı → Google Ses Hizmetleri → Ayarlar → Ses verilerini yükle → Arapça (Arabic)** paketini indirip tekrar deneyin.
- **Tavaf sırasında ekran kapanıyorsa:**
  Telefonun aşırı pil tasarrufu ekranı açık tutmayı engelleyebilir. **Telefon Ayarları → Uygulamalar → Refik → Pil → "Kısıtlama yok"** seçeneğini açabilirsiniz.
- **Kapalı alanda GPS zayıflarsa:**
  Mescid-i Haram'ın kapalı katlarında veya Sa'y koridorunda uydu sinyali zayıflayabilir. Mevcut sayınız asla silinmez; büyük **+1** düğmesiyle veya sağdaki **7 boncuklu tesbihle** güvenle devam edebilirsiniz.
- **Pusula dönmüyorsa:**
  Bazı telefonlarda manyetometre sensörü yoktur veya kalibrasyon gerekir. Telefonunuzu düz tutup havada **"8" işareti çizerek** kalibre edebilirsiniz.
- **Harita uyarı notu:**
  Uygulama içi harita şematik yönlendirme içindir. Kalabalık dönemlerde ve geçici kapanmalarda sahadaki resmi Mescid-i Harâm / Mescid-i Nebevî tabelalarını esas alın.
