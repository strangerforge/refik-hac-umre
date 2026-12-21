<div align="center">

<img src="public/icons/icon-192.png" width="88" height="88" alt="Refik App Icon" />

<p>
  <strong>English</strong> · <a href="README.tr.md">Türkçe</a>
</p>

# Refik: Hajj & Umrah Companion

**Free, ad-free, registration-free, offline-first Installable PWA & Android APK companion for Hajj and Umrah pilgrims.**

[Open Live PWA](https://tavaf.vercel.app) · [Download Android APK](https://github.com/strangerforge/refik-hac-umre/releases/latest/download/Refik-Hac-Umre-Arkadasi.apk) · [Turkish Install Guide](KURULUM_REHBERI.md)

[![Release](https://img.shields.io/github/v/release/strangerforge/refik-hac-umre?color=D4A238&label=Release)](https://github.com/strangerforge/refik-hac-umre/releases/latest)
[![CI](https://img.shields.io/github/actions/workflow/status/strangerforge/refik-hac-umre/ci.yml?label=CI)](https://github.com/strangerforge/refik-hac-umre/actions)
[![PWA](https://img.shields.io/badge/PWA-Installable%20%E2%80%A2%20Offline-0F1D3A?logo=pwa&logoColor=D4A238)](https://tavaf.vercel.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981.svg)](LICENSE)

</div>

---

## Interactive Preview (GIF)

<div align="center">
  <img src="docs/screenshots/refik-demo.gif" width="280" alt="Refik App Demo Walkthrough" />
</div>

## Screenshots

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/home.png" width="180" alt="Home Screen" /><br/><sub><b>Home &amp; Daily Hub</b></sub></td>
    <td align="center"><img src="docs/screenshots/guides.png" width="180" alt="Umrah & Hajj Guides" /><br/><sub><b>Step-by-Step Guides</b></sub></td>
    <td align="center"><img src="docs/screenshots/tawaf.png" width="180" alt="Tawaf Counter" /><br/><sub><b>Tawaf &amp; Sa'y Counter</b></sub></td>
    <td align="center"><img src="docs/screenshots/duas.png" width="180" alt="Duas & Audio" /><br/><sub><b>Duas &amp; Offline Audio</b></sub></td>
    <td align="center"><img src="docs/screenshots/dark-mode.png" width="180" alt="Dark Mode" /><br/><sub><b>Night / Dark Mode</b></sub></td>
  </tr>
</table>

---

## Highlights

- **Installable PWA + Android APK:** Open [tavaf.vercel.app](https://tavaf.vercel.app) on Android, iOS, or Desktop and install directly to your home screen as a full-screen offline PWA (with Service Worker + Web App Manifest), or install the signed native Android APK.
- **100% Offline-First Core:** All worship guides, counters, prayers, Quran, Qibla compass, prayer times, and emergency tools work in airplane mode.
- **Step-by-Step Umrah & Hajj Guides:** Interactive guides with 4-madhhab notes (Hanafi, Shafi'i, Maliki, Hanbali), gender-specific rulings, Miqat & Ihram prohibitions, and progress tracking.
- **Tawaf & Sa'y Counter:** Interactive 6-faced draggable 3D Kaaba cube, 2D view, live `MM:SS` stopwatch (auto-pauses on Wudu pause), 7-bead Tasbih, GPS distance-to-Kaaba badge + indoor step-counter, lap-specific duas, Haptics, Keep-Awake, and PDF worship history export.
- **Full Offline Quran & Duas:** All 114 surahs (6,236 ayahs) with Turkish/English surah names, ayah-by-ayah Turkish transliteration, Diyanet & EN translations, independent view toggles, per-ayah Arabic audio, lazy per-surah offline JSON loading, 194+ categorized duas, 13 embedded Arabic MP3 recitations, and native Android TTS (`RefikSpeechPlugin`).
- **Offline Prayer Times, Qibla & Maps:** Astronomical prayer calculation (`adhan`) for 325+ cities with IANA timezones, sensor-based Qibla compass (with sensor fallback notice), 1–140 Masjid al-Haram gate range finder, detailed Masjid al-Nabawi schematic, 47 Siyer landmarks with 12 offline vector illustrations & estimated taxi fares, 1-tap Google Maps directions, and offline Hotel / Saved-Spot return compass with ≤ 25 m arrival alert.
- **Travel, Optional Free AI & Safety Suite:** Intraday live SAR/USD/EUR converter, multi-currency trip budget, trip summary & city transfer planner, packing checklist, serverless Family Code & structured WhatsApp taxi/trip composer, optional free Google Gemini (`gemini-2.5-flash`) Q&A & two-way (`TR↔AR`) translator with offline fallback, and 3-language (TR/EN/AR) SOS Emergency ID card (`911` & `997`).
- **Native Android OTA Updates:** Custom Capacitor plugin (`RefikOtaPlugin`) with HTTPS-only downloads, SHA-256 verification, Zip-Slip protection, and a 10-second anti-brick automatic rollback watchdog.
- **Zero Ads, Zero Paywalls, Zero Tracking:** 100% free forever with Turkish default UI and optional English toggle.

## Tech Stack

- **Frontend & PWA:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Web App Manifest, Service Worker (`public/sw.js`), self-hosted WOFF2 fonts (`Manrope` & `Newsreader`)
- **Mobile Runtime:** Capacitor 7 (Android `minSdk 23` → `targetSdk 35`) + custom Java plugins (`RefikSpeechPlugin`, `RefikOtaPlugin`)
- **Offline Engines:** `adhan` (prayer times), `jspdf` (PDF summary export), lazy per-surah `public/data/quran/` JSONs, embedded MP3s
- **Testing & CI:** Vitest + React Testing Library (**86 automated tests across 17 suites**), GitHub Actions CI

## Quick Start

```bash
npm install
npm run dev          # Local development server
npm test             # Run all automated tests (Vitest)
npm run build        # Production web & PWA build
npm run android:sync # Build web bundle and sync Capacitor Android project
```

## Android Signing & Privacy Note

Release signing credentials (`android/app/refik-release.jks`, `android/keystore.properties`), local environment files (`.env.local`), and compiled APKs are excluded via `.gitignore`. To build a signed Android release APK locally, place your own keystore and `android/keystore.properties`.

## License

Released under the [MIT License](LICENSE).
