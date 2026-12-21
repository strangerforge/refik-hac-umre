<div align="center">

<img src="public/icons/icon-192.png" width="88" height="88" alt="Refik Uygulama İkonu" />

<p>
  <a href="README.md">English</a> · <strong>Türkçe</strong>
</p>

# Refik: Hac & Umre Arkadaşı

**Ücretsiz, reklamsız, üyeliksiz ve öncelikli çevrimdışı (offline-first) yüklenebilir PWA & Android APK Hac ve Umre rehberi.**

[Canlı PWA'yı Aç](https://tavaf.vercel.app) · [Android APK İndir](https://github.com/strangerforge/refik-hac-umre/releases/latest/download/Refik-Hac-Umre-Arkadasi.apk) · [Kurulum Rehberi](KURULUM_REHBERI.md)

[![Sürüm](https://img.shields.io/github/v/release/strangerforge/refik-hac-umre?color=D4A238&label=S%C3%BCr%C3%BCm)](https://github.com/strangerforge/refik-hac-umre/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/strangerforge/refik-hac-umre/ci.yml?label=CI)](https://github.com/strangerforge/refik-hac-umre/actions)
[![PWA](https://img.shields.io/badge/PWA-Y%C3%BCklenebilir%20%E2%80%A2%20%C3%87evrimd%C4%B1%C5%9F%C4%B1-0F1D3A?logo=pwa&logoColor=D4A238)](https://tavaf.vercel.app)
[![Lisans: MIT](https://img.shields.io/badge/Lisans-MIT-10B981.svg)](LICENSE)

</div>

---

## Uygulama Önizleme (GIF)

<div align="center">
  <img src="docs/screenshots/refik-demo.gif" width="280" alt="Refik Uygulama Demo Önizlemesi" />
</div>

## Ekran Görüntüleri

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/home.png" width="180" alt="Ana Ekran" /><br/><sub><b>Ana Ekran &amp; Özet</b></sub></td>
    <td align="center"><img src="docs/screenshots/guides.png" width="180" alt="Umre ve Hac Rehberi" /><br/><sub><b>Adım Adım Rehberler</b></sub></td>
    <td align="center"><img src="docs/screenshots/tawaf.png" width="180" alt="Tavaf Sayacı" /><br/><sub><b>Tavaf &amp; Sa'y Sayacı</b></sub></td>
    <td align="center"><img src="docs/screenshots/duas.png" width="180" alt="Dualar ve Sesli Dinleme" /><br/><sub><b>Dualar &amp; Çevrimdışı Ses</b></sub></td>
    <td align="center"><img src="docs/screenshots/dark-mode.png" width="180" alt="Gece Modu" /><br/><sub><b>Gece Modu</b></sub></td>
  </tr>
</table>

---

## Öne Çıkan Özellikler

- **Yüklenebilir PWA + Android APK:** Android, iPhone (Safari) veya bilgisayardan [tavaf.vercel.app](https://tavaf.vercel.app) adresini açıp tek dokunuşla **Ana Ekrana Ekle (PWA)** ile çevrimdışı uygulama olarak yükleyebilir ya da imzalı Android APK dosyasını kurabilirsiniz.
- **%100 Çevrimdışı Temel Deneyim:** Tüm ibadet rehberleri, tavaf/sa'y sayacı, dualar, Kur'an, kıble pusulası, namaz vakitleri ve acil durum araçları uçak modunda sorunsuz çalışır.
- **Adım Adım Umre & Hac Rehberi:** 4 mezhep (Hanefî, Şâfiî, Mâlikî, Hanbelî) fıkıh notları, kadınlara özel durum rehberi, mikat & ihram yasakları ve adım takip sistemi.
- **Tavaf & Sa'y Sayacı:** Sürüklenebilir 6 yüzlü 3B Kâbe küpü, 2B görünüm, abdest molasında otomatik duraklayan canlı `MM:SS` kronometre, 7 şavt boncuğu, canlı Kâbe mesafe rozeti, GPS + kapalı alan adım sayacı, şavt duaları, titreşim, ekranı açık tutma ve PDF ibadet özeti.
- **Çevrimdışı Kur'an & Dualar:** 114 sure (6.236 ayet) için Türkçe sure adları, ayet ayet Türkçe okunuş, Diyanet meali, 3 bağımsız görünüm düğmesi, ayet bazlı Arapça sesli dinleme, sure bazlı hafif çevrimdışı yükleme, 194+ dua, 13 gömülü Arapça MP3 tilaveti ve özel Android sesli okuma eklentisi (`RefikSpeechPlugin`).
- **Namaz Vakitleri, Kıble & Harita:** 325+ şehir için çevrimdışı namaz vakitleri (`adhan`), sensör uyarı destekli kıble pusulası, 1–140 Mescid-i Haram kapı bulucu, ayrıntılı Mescid-i Nebevî şeması, 12 vektör illüstrasyonlu ve tahmini taksi ücretli 47 Siyer mekânı, tek dokunuşla Google Haritalar yol tarifi ve ≤ 25 m varış bildirimli Otel / Kayıtlı Nokta dönüş pusulası.
- **Yolculuk, İsteğe Bağlı Ücretsiz YZ & Güvenlik:** Dakikalık canlı SAR/USD/EUR kur çevirici, çoklu para birimli bütçe, şehir geçişli seyahat özeti, hazırlık listesi, sunucusuz Aile Kodu & WhatsApp taksi/gezi paylaşımı, isteğe bağlı ücretsiz Google Gemini (`gemini-2.5-flash`) asistan & iki yönlü (`TR↔AR`) çeviri ve 3 dilli (TR/EN/AR) Acil Durum (SOS · `911` & `997`) kimlik kartı.
- **Otomatik Android OTA Güncelleme:** Özel Capacitor eklentisi (`RefikOtaPlugin`) ile APK silmeden HTTPS + SHA-256 doğrulamalı ve 10 saniyelik otomatik geri alma korumalı güncelleme.
- **Tamamen Ücretsiz & Reklamsız:** Üyelik yok, reklam yok, abonelik yok, veri takibi yok. Ana dil %100 Türkçe (Ayarlardan isteğe bağlı İngilizce).

## Geliştirici Komutları

```bash
npm install
npm run dev          # Yerel geliştirme sunucusu
npm test             # Tüm otomatik testler (Vitest - 86 test)
npm run build        # Üretim web & PWA derlemesi
npm run android:sync # Web derlemesi + Capacitor Android senkronizasyonu
```

## Gizlilik & İmzalama Notu

`android/app/refik-release.jks`, `android/keystore.properties`, `android/local.properties`, `.env.local` ve derlenmiş `*.apk` dosyaları güvenlik gereği `.gitignore` ile repo dışında tutulur. Kendi imzalı Release APK dosyanızı derlemek için kendi imza anahtarınızı ve `android/keystore.properties` dosyanızı yerel olarak eklemeniz gerekir.

## Lisans

[MIT Lisansı](LICENSE) altında açık kaynak olarak sunulmaktadır.
