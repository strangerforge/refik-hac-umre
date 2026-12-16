<div align="center">

# Refik: Hajj & Umrah Companion

**Free, ad-free, registration-free, offline-first Android & Web companion for Hajj and Umrah pilgrims.**

[Türkçe README](README.tr.md) · [Live Web Preview](https://tavaf.vercel.app) · [Download Android APK](https://github.com/strangerforge/refik-ota/releases/latest/download/Refik-Hac-Umre-Arkadasi.apk)

[![Release](https://img.shields.io/github/v/release/strangerforge/refik-hac-umre?color=D4A238&label=Release)](https://github.com/strangerforge/refik-hac-umre/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/strangerforge/refik-hac-umre/ci.yml?label=CI)](https://github.com/strangerforge/refik-hac-umre/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-0F1D3A.svg)](LICENSE)
[![Live Preview](https://img.shields.io/badge/Web%20Preview-tavaf.vercel.app-1E3A5F)](https://tavaf.vercel.app)

</div>

---

## Highlights

- **100% Offline-First Core:** All worship guides, counters, prayers, Quran, Qibla compass, prayer times, and emergency tools work in airplane mode.
- **Step-by-Step Umrah & Hajj Guides:** Interactive guides with 4-madhhab notes (Hanafi, Shafi'i, Maliki, Hanbali), gender-specific rulings, Miqat & Ihram prohibitions, and progress tracking.
- **Tawaf & Sa'y Counter:** 2D/3D Kaaba visual, 7-bead Tasbih, GPS + indoor step-counter mode, lap-specific duas, Haptics, Keep-Awake, and PDF worship history export.
- **Full Offline Quran & Duas:** All 114 surahs (6,236 ayahs), 194+ categorized duas with Arabic text, Turkish pronunciation, and translation, plus 13 embedded offline Arabic MP3 recitations and native Android TTS (`RefikSpeechPlugin`).
- **Offline Prayer Times, Qibla & Maps:** Astronomical prayer calculation (`adhan`) for 325+ cities with IANA timezones, sensor-based Qibla compass, 47 Siyer & Haram landmarks, and offline Hotel / Gate / Shoe-Rack photo pin finder.
- **Travel & Safety Suite:** Intraday live SAR/USD/EUR converter (with 3-tier fallback & offline cache), multi-currency trip budget, packing checklist, serverless Family Code sync, and 3-language (TR/EN/AR) SOS Emergency ID card.
- **Native Android OTA Updates:** Custom Capacitor plugin (`RefikOtaPlugin`) with HTTPS-only downloads, SHA-256 verification, Zip-Slip protection, and a 10-second anti-brick automatic rollback watchdog.
- **Zero Ads, Zero Paywalls, Zero Tracking:** 100% free forever with Turkish default UI and optional English toggle.

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons, self-hosted WOFF2 fonts (`Manrope` & `Newsreader`)
- **Mobile Runtime:** Capacitor 7 (Android `minSdk 23` → `targetSdk 35`) + custom Java plugins (`RefikSpeechPlugin`, `RefikOtaPlugin`)
- **Offline Engines:** `adhan` (prayer times), `jspdf` (PDF summary export), local `quran_full.json`, embedded MP3s
- **Testing & CI:** Vitest + React Testing Library (**65 automated tests across 15 suites**), GitHub Actions CI

## Quick Start

```bash
npm install
npm run dev          # Local development server
npm test             # Run all automated tests (Vitest)
npm run build        # Production web build
npm run android:sync # Build web bundle and sync Capacitor Android project
```

## Android Signing & Privacy Note

Release signing credentials (`android/app/refik-release.jks`, `android/keystore.properties`), local environment files (`.env.local`), and compiled APKs are excluded via `.gitignore`. To build a signed Android release APK locally, place your own keystore and `android/keystore.properties`.

## License

Released under the [MIT License](LICENSE).
