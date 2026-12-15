# Refik: Hac & Umre Arkadaşı

Ücretsiz, reklamsız, üyeliksiz ve öncelikli çevrimdışı (offline-first) Android + Web Hac & Umre rehber uygulaması.

- **Web Önizleme:** https://tavaf.vercel.app
- **OTA Güncelleme Kanalı:** https://github.com/strangerforge/refik-ota

## Komutlar

```bash
npm install
npm run dev          # Yerel geliştirme sunucusu
npm test             # Tüm otomatik testler (Vitest)
npm run build        # Üretim web derlemesi
npm run android:sync # Web derle + Capacitor Android senkronizasyonu
npm run ota:publish  # Yeni OTA güncellemesini GitHub'a yayınla
```

## Gizlilik & İmzalama Notu

`android/app/refik-release.jks`, `android/keystore.properties`, `android/local.properties`, `.env.local` ve derlenmiş `*.apk` dosyaları güvenlik gereği `.gitignore` ile repo dışında tutulmuştur. Başka bir bilgisayarda imzalı Release APK derlemek için kendi `android/keystore.properties` ve `.jks` anahtar dosyanızı güvenli yolla yerleştirin.
