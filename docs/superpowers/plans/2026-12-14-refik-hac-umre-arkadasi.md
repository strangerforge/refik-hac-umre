# Refik: Hac & Umre Arkadaşı Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and package **Refik: Hac & Umre Arkadaşı** (`Refik: Hajj & Umrah Companion`) — a 100% free, ad-free, registration-free, offline-first Android APK covering all 30 modules approved in `GEREKSINIMLER.md` and `TASARIM.md`.

**Architecture:** React 19 + TypeScript + Vite + Tailwind CSS v4 mobile web app packaged as a native Android APK via Capacitor 7 (`com.refik.hacumre`) using local JDK 21 and Android SDK 34/35. All core religious content, full Quran (114 surahs), 47 Siyer sites, offline vector maps, embedded core Arabic dua audio files, and `adhan` astronomical calculations live inside the APK; all personal data lives strictly in device-local IndexedDB/localStorage with zero central server.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS v4, Lucide React, Capacitor 7 (Android), `adhan`, `jspdf`, `idb`, Vitest, React Testing Library.

**Spec:** [TASARIM.md](../../../TASARIM.md) and [GEREKSINIMLER.md](../../../GEREKSINIMLER.md)

## Global Constraints

- App name: `"Refik: Hac & Umre Arkadaşı"` (TR default) and `"Refik: Hajj & Umrah Companion"` (optional EN switch in Settings).
- Primary UI language is 100% Turkish by default; Arabic prayers/verses stay Arabic with Turkish pronunciation and Turkish meaning underneath; optional English mode translates UI, steps, duas (with EN transliteration & meaning), Quran translation, glossary, map, and tools (Turkey-specific road-trip/ilmihal details summarized in EN).
- Light theme: Deep Navy `#0F1D3A`, Warm Cream `#F7F3EA`, Card Ivory `#FFFDF9`, Gold `#D4A238`, Text `#121A2B`; Dark theme: Midnight Navy `#0A1224`, Card Navy `#13203B`, Bright Gold `#E5B44B`, Text `#F4F1EA`.
- Ruling badges: Farz/Rükün `#9B2C2C`, Vacip/Şart `#B45309`, Sünnet `#1E6B52`, Müstehap `#1D4ED8`.
- Zero ads, zero IAP/Premium locks, zero mandatory login/registration, zero telemetry/server data upload.
- Android permissions strictly limited to: `ACCESS_FINE_LOCATION`, `ACCESS_COARSE_LOCATION`, `ACTIVITY_RECOGNITION`, `VIBRATE`, `WAKE_LOCK`, `POST_NOTIFICATIONS`, `SCHEDULE_EXACT_ALARM`, `RECORD_AUDIO` (mic button only), `INTERNET`, `ACCESS_NETWORK_STATE`, camera/file picker. Explicitly prohibited: `READ_CONTACTS`, `READ_SMS`, `READ_CALL_LOG`, `ACCESS_BACKGROUND_LOCATION`.
- Target APK size: `< 55 MB`, Android 7.0+ (`minSdkVersion 24`, `targetSdkVersion 35`), compiled locally with `JAVA_HOME` (JDK 21) and `ANDROID_HOME=<ANDROID_SDK_PATH>`.
- Every fiqh answer and Siyer story must display an explicit source citation (Diyanet / Din İşleri Yüksek Kurulu / classical Siyer references).

## Review Focus

- **Noisy / indoor GPS drift during Tawaf & Sa'y (`accuracy > 35m` or sudden coordinate jump):** must reject noisy readings, never false-increment laps, keep current progress intact, and surface a clear fallback prompt to step/manual/7-bead tasbih mode (pinned in Task 5).
- **Airplane mode (`navigator.onLine === false`) and failed network requests (weather, FX, OSM tiles, online AI):** must never throw unhandled errors or render blank screens; must display offline astronomical/cached values with an explicit `"Çevrimdışı"` notice (pinned in Tasks 2, 3, 7, 9).
- **Denied runtime permissions (Location, Camera, Microphone, Notifications):** denying any permission must gracefully switch to manual/city-select/offline alternatives without breaking the screen (pinned in Tasks 3, 5, 7, 9).
- **Default TR + optional EN switch & Arabic script/font-size scaling (`S/M/L/XL`, Mushaf vs IndoPak):** Arabic text must never lose its matching language transliteration/meaning, and `XL` sizing must not clip navigation or buttons (pinned in Tasks 1, 6).
- **Privacy & AndroidManifest guard:** startup must trigger zero outbound tracking/telemetry requests, and `AndroidManifest.xml` must contain none of the prohibited permissions (`READ_CONTACTS`, `READ_SMS`, `READ_CALL_LOG`, `ACCESS_BACKGROUND_LOCATION`) (pinned in Tasks 1, 10).

---

## File Structure

- `package.json`, `vite.config.ts`, `tsconfig.json`, `capacitor.config.ts`, `index.html` — App build, Vitest, Tailwind v4, and Capacitor 7 Android configuration.
- `src/types/app.ts` — Shared TypeScript interfaces for settings, sessions, guides, duas, places, documents, expenses, and family pins.
- `src/styles/theme.css` — Light/Dark CSS variables, 4 font-size scales, Mushaf & IndoPak local Arabic `@font-face` declarations, and high-contrast worship mode rules.
- `src/i18n/index.ts`, `src/i18n/tr.ts`, `src/i18n/en.ts` — Default 100% TR and optional EN translation dictionaries + `useTranslation` hook.
- `src/services/storage.ts` — Local-only persistence (`localStorage` for settings/progress + `idb` IndexedDB for binary documents/photos/journal/sessions).
- `src/services/prayerTimes.ts`, `src/services/qibla.ts`, `src/services/notifications.ts` — Offline `adhan` prayer/kerahat/duha/teheccüd engine, Hijri date formatter, 325-city offline Qibla, and opt-in local notifications.
- `src/services/tawafEngine.ts`, `src/services/pdfExport.ts`, `src/services/shareCard.ts` — Pure GPS angular-sweep & Sa'y state machine, `jsPDF` completion certificate generator, and Canvas daily dua/hadith image card renderer.
- `src/services/audioPlayer.ts`, `src/services/search.ts`, `src/services/weatherFx.ts`, `src/services/familyCode.ts` — Embedded core Arabic audio + offline TTS player, unified cross-module search, cached open weather/FX fetcher, and serverless Family Code encoder/decoder.
- `src/context/AppContext.tsx` — Global settings (lang, theme, madhhab, gender, specialMode, fontSize, arabicFont), active route, active worship session, and favorites state.
- `src/components/Layout.tsx`, `src/components/BottomNav.tsx`, `src/components/AllFeaturesModal.tsx`, `src/components/AudioBar.tsx`, `src/components/RulingBadge.tsx` — Persistent 5-tab bar with raised center `Menü`, persistent red `SOS` button, and shared UI primitives.
- `src/data/` — Offline bundled datasets: `guides.ts`, `library.ts`, `duas.ts`, `esma.ts`, `quran/index.json` + `quran/surahs/*.json`, `mapData.ts`, `siyerPlaces.ts`, `cities.ts`, `checklists.ts`, `programs.ts`, `roadTrip.ts`, `phrases.ts`, `dailyContent.ts`, `officialLinks.ts`.
- `src/features/home/HomeScreen.tsx` — 4-metric bar, global search, resume card, trip card, quick actions, daily dua/ayah cards.
- `src/features/guides/` — `GuidesScreen.tsx`, `StepDetailView.tsx`, `LibraryScreens.tsx` (Ilmihal, SSS, Ihram Checker, Kurban, Mikat, Glossary, Post-Umrah).
- `src/features/tawaf/` — `TawafCounterScreen.tsx`, `KaabaView2D3D.tsx`, `TawafTasbih.tsx`, `CompletionModal.tsx`, `HistoryScreen.tsx`.
- `src/features/duas/` — `DuasScreen.tsx`, `QuranScreen.tsx`, `EsmaScreen.tsx`, `ZikirmatikScreen.tsx`.
- `src/features/map/` — `MapScreen.tsx`, `SiyerDetailScreen.tsx`, `HotelFinderScreen.tsx`, `SpotRecorderScreen.tsx`.
- `src/features/prayer/` — `PrayerTimesScreen.tsx`, `QiblaScreen.tsx`.
- `src/features/travel/` — `ChecklistScreen.tsx`, `PlannerScreen.tsx`, `VaultScreen.tsx`, `NotebooksScreen.tsx`, `BudgetScreen.tsx`, `RoadTripScreen.tsx`, `CalmHoursScreen.tsx`, `OfficialLinksScreen.tsx`.
- `src/features/assist/` — `SosScreen.tsx`, `PhrasesTranslateScreen.tsx`, `AssistantScreen.tsx`, `FamilyCommunityScreen.tsx`, `EsimGuideScreen.tsx`, `SettingsScreen.tsx`.
- `public/audio/` & `public/fonts/` — Compressed core Arabic dua audio files (Opus/MP3) and local Mushaf + IndoPak Arabic font files.
- `android/` — Capacitor Android project configured with minimal `AndroidManifest.xml`, app icon, and Gradle build outputting `Refik-Hac-Umre-Arkadasi.apk`.

---

### Task 1: Project Scaffold, Capacitor Android APK Pipeline, Theme & i18n Foundation

**Files:**
- Create: `package.json`, `vite.config.ts`, `tsconfig.json`, `index.html`, `capacitor.config.ts`
- Create: `src/types/app.ts`, `src/styles/theme.css`, `src/i18n/index.ts`, `src/i18n/tr.ts`, `src/i18n/en.ts`, `src/services/storage.ts`, `src/context/AppContext.tsx`, `src/App.tsx`, `src/main.tsx`
- Create: `tests/foundation.test.ts`, `tests/manifest.test.ts`
- Generate: `android/` via Capacitor + update `android/app/src/main/AndroidManifest.xml`

**Interfaces:**
- Produces: `AppSettings`, `Language` (`'tr' | 'en'`), `ThemeMode` (`'light' | 'dark'`), `Madhhab` (`'hanefi' | 'safii' | 'maliki' | 'hanbeli'`), `Gender` (`'male' | 'female'`), `FontSize` (`'sm' | 'md' | 'lg' | 'xl'`), `ArabicFont` (`'mushaf' | 'indopak'`), `useApp()`, `useTranslation()`, `storage.get/set/getBlob/setBlob/deleteBlob`.

- [ ] **Step 1: Initialize Vite + React 19 + TypeScript + Tailwind v4 + Capacitor 7 + Vitest dependencies**
  Install core packages (`react`, `react-dom`, `lucide-react`, `adhan`, `jspdf`, `idb`, `@capacitor/core`, `@capacitor/cli`, `@capacitor/android`, `@capacitor/geolocation`, `@capacitor/haptics`, `@capacitor/local-notifications`, `@capacitor/filesystem`, `@capacitor/share`, `@capacitor/camera`, `@capacitor-community/keep-awake`, `@capacitor-community/text-to-speech`, `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`, `tailwindcss`, `@tailwindcss/vite`). Configure `capacitor.config.ts` with `appId: 'com.refik.hacumre'`, `appName: 'Refik: Hac & Umre Arkadaşı'`, `webDir: 'dist'`.

- [ ] **Step 2: Write failing foundation & manifest guard tests**
  In `tests/foundation.test.ts`: assert default language is `'tr'`, app title is `'Refik: Hac & Umre Arkadaşı'` in TR and `'Refik: Hajj & Umrah Companion'` in EN, default theme is `'light'`, switching theme updates `document.documentElement.dataset.theme`, switching font size updates `data-font-size` (`sm|md|lg|xl`), switching Arabic font updates `data-arabic-font` (`mushaf|indopak`), and zero `fetch()` calls happen on initial mount.
  In `tests/manifest.test.ts`: read `android/app/src/main/AndroidManifest.xml` and assert it contains `ACCESS_FINE_LOCATION` and `VIBRATE` while NOT containing `READ_CONTACTS`, `READ_SMS`, `READ_CALL_LOG`, or `ACCESS_BACKGROUND_LOCATION`.

- [ ] **Step 3: Run tests to verify failure**
  Run: `npx vitest run tests/foundation.test.ts tests/manifest.test.ts`
  Expected: FAIL (modules and Android manifest not created yet).

- [ ] **Step 4: Implement `src/types/app.ts`, `src/styles/theme.css`, `src/i18n/*`, `src/services/storage.ts`, `src/context/AppContext.tsx`, and bundle local Mushaf & IndoPak Arabic fonts**
  Implement exact light/dark hex tokens from Global Constraints, local `@font-face` files in `public/fonts/`, and local-only IndexedDB (`refik-db`) + `localStorage` persistence with zero network calls on startup.

- [ ] **Step 5: Build web bundle, initialize Capacitor Android project, configure minimal `AndroidManifest.xml`, and verify first `.apk` build**
  Run: `npm run build` then `npx cap add android` (with `ANDROID_HOME=<ANDROID_SDK_PATH>`), restrict `AndroidManifest.xml` permissions strictly to Global Constraints, run `npx cap sync android`, and compile `android\gradlew.bat assembleDebug`.
  Expected: `android\app\build\outputs\apk\debug\app-debug.apk` created cleanly.

- [ ] **Step 6: Run foundation & manifest tests**
  Run: `npx vitest run tests/foundation.test.ts tests/manifest.test.ts`
  Expected: PASS (all assertions green).

---

### Task 2: Navigation Shell, Home Screen, Global Search, Daily Cards & All-Features Menu

**Files:**
- Create: `src/data/dailyContent.ts`
- Create: `src/services/search.ts`, `src/services/weatherFx.ts`, `src/services/shareCard.ts`
- Create: `src/components/Layout.tsx`, `src/components/BottomNav.tsx`, `src/components/AllFeaturesModal.tsx`
- Create: `src/features/home/HomeScreen.tsx`
- Create: `tests/homeAndSearch.test.ts`

**Interfaces:**
- Consumes: `useApp()`, `useTranslation()`, `storage`, `getNextPrayerSummary()` (stubbed cleanly and connected in Task 3).
- Produces: `AppRoute` union covering all 30 features, `navigate(route, params?)`, `searchAllContent(query, lang): SearchResult[]`, `generateDailyShareCard(item, theme): Promise<Blob>`, `getCachedWeatherAndFx(): Promise<StatusMetrics>`.

- [ ] **Step 1: Write failing tests for navigation, global search, non-repeating daily content, and offline weather/FX resilience**
  In `tests/homeAndSearch.test.ts`: assert 5 bottom tabs (`Ana Sayfa`, `Rehber`, `Menü`, `Dualar`, `Harita`) and persistent `SOS` button render; clicking center `Menü` opens all 5 organized feature categories; `getDailyAyahHadith(dayIndex)` does not repeat within the pool size; when `fetch` rejects (`navigator.onLine === false`), `getCachedWeatherAndFx()` returns fallback cached values with `isOffline: true` without throwing; `searchAllContent('telbiye', 'tr')` returns matching results.

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run tests/homeAndSearch.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement navigation shell, 4-metric strip (Prayer, Temp, SAR/TRY, Hijri date), Trip Card, Resume Card, Global Search, Daily Dua/Ayah+Hadith Canvas share card, and All-Features Menu**
  Use `Intl.DateTimeFormat('tr-TR-u-ca-islamic-umalqura', ...)` with deterministic offline fallback for Hijri date. Wire every route in `AllFeaturesModal` to its target view registry.

- [ ] **Step 4: Run tests and verify production build**
  Run: `npx vitest run tests/homeAndSearch.test.ts` and `npm run build`
  Expected: PASS.

---

### Task 3: Offline Prayer Times, Kerahat/Duha/Teheccüd, 325-City Qibla Compass & Opt-In Notifications

**Files:**
- Create: `src/data/cities.ts` (325+ global/Turkey/KSA cities with lat/lng)
- Create: `src/services/prayerTimes.ts`, `src/services/qibla.ts`, `src/services/notifications.ts`
- Create: `src/features/prayer/PrayerTimesScreen.tsx`, `src/features/prayer/QiblaScreen.tsx`
- Create: `tests/prayerQibla.test.ts`

**Interfaces:**
- Consumes: `useApp()`, `storage`, `adhan`, `@capacitor/local-notifications`.
- Produces: `calculateDailyTimes(coords, date, method): DailyPrayerSchedule` (includes `imsak, gunes, ogle, ikindi, aksam, yatsi, kerahatMorning, kerahatNoon, kerahatEvening, kusluk, teheccud, nextPrayer, countdownSeconds, isOfflineCalc: true`), `calculateQiblaBearing(lat, lng): number`, `scheduleOptInNotifications(prefs, schedule)`.

- [ ] **Step 1: Write failing tests for astronomical times, Qibla bearing, denied-GPS fallback, and opt-in notification default**
  In `tests/prayerQibla.test.ts`: assert `calculateDailyTimes` for Mecca (`21.4225, 39.8262`) returns valid chronological 5 prayers + kerahat + kuşluk + teheccüd with `isOfflineCalc === true`; assert `calculateQiblaBearing(41.0082, 28.9784)` (Istanbul) is within `149°–153°`; assert default notification preferences are all `off` (zero unsolicited notifications); assert `QiblaScreen` lets user pick from 325+ cities when geolocation permission is denied.

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run tests/prayerQibla.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement `cities.ts`, `prayerTimes.ts`, `qibla.ts`, `notifications.ts`, `PrayerTimesScreen.tsx`, and `QiblaScreen.tsx`**
  Connect `PrayerTimesScreen` live countdown into `HomeScreen`'s 4-metric strip. Support per-prayer `Sesli / Sessiz / Kapalı` selector + opt-in Ravza & hydration alarms.

- [ ] **Step 4: Run tests**
  Run: `npx vitest run tests/prayerQibla.test.ts`
  Expected: PASS.

---

### Task 4: 5 Step-by-Step Worship Guides (4 Madhhabs, Gender/Special Mode) & Diyanet Reference Library

**Files:**
- Create: `src/data/guides.ts` (Umre, Temettu, Kıran, İfrad, Medine Ziyareti — SVG illustrations, 4 madhhab × gender/special-state rulings, sources, step duas)
- Create: `src/data/library.ts` (Diyanet Ilmihal chapters, DİYK SSS, Ihram Prohibitions & "İhramım Bozuldu mu?" interactive checker, Kurban Hükümleri, Mikat Mahalleri, 90+ Glossary terms, Post-Umrah guide)
- Create: `src/components/RulingBadge.tsx`, `src/components/StepIllustration.tsx`
- Create: `src/features/guides/GuidesScreen.tsx`, `src/features/guides/StepDetailView.tsx`, `src/features/guides/LibraryScreens.tsx`
- Create: `tests/guidesAndLibrary.test.ts`

**Interfaces:**
- Consumes: `useApp()`, `AudioBar` (from Task 6, clean prop interface), `storage`.
- Produces: `WORSHIP_FLOWS`, `filterStepsByPreferences(flowId, madhhab, gender, specialMode, showSunnahNafl)`, `evaluateIhramIncident(incidentId, madhhab)`, `GLOSSARY_TERMS` (90+ items), `FAQ_ITEMS`, `ILMIHAL_CHAPTERS`, `MIKAT_POINTS`.

- [ ] **Step 1: Write failing tests for madhhab/gender filtering, Sunnah/Nafl toggle, jump-to-any-step, glossary count & source citations**
  In `tests/guidesAndLibrary.test.ts`: assert all 5 flows exist; toggling `showSunnahNafl = false` hides `sunnet`/`mustehap` steps and keeps `farz`/`rukun`/`sart`/`vacip`; selecting `female` + `specialMode = true` surfaces women-specific ruling notes; `GLOSSARY_TERMS.length >= 90`; every FAQ, Ilmihal, Ihram penalty, and Kurban entry has a non-empty `source` string; user can jump directly to step 3 (`Tavaf`) without completing step 1.

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run tests/guidesAndLibrary.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Author structured TR+EN data files (`guides.ts`, `library.ts`) and build guide + library screens with custom crisp SVG illustrations**
  Ensure every ruling badge uses the exact spec palette, every entry cites its Diyanet/DİYK/classical reference, and "İhramım Bozuldu mu?" evaluates penalties (`sorun yok`, `sadaka`, `dem`, `bedene`) per selected madhhab.

- [ ] **Step 4: Run tests**
  Run: `npx vitest run tests/guidesAndLibrary.test.ts`
  Expected: PASS.

---

### Task 5: GPS + Step + Manual + 7-Bead Tasbih Tawaf & Sa'y Counter, 2D/3D View, PDF Certificate & History

**Files:**
- Create: `src/services/tawafEngine.ts`, `src/services/pdfExport.ts`
- Create: `src/features/tawaf/KaabaView2D3D.tsx`, `src/features/tawaf/TawafTasbih.tsx`, `src/features/tawaf/CompletionModal.tsx`, `src/features/tawaf/TawafCounterScreen.tsx`, `src/features/tawaf/HistoryScreen.tsx`
- Create: `tests/tawafEngine.test.ts`

**Interfaces:**
- Consumes: `useApp()`, `storage`, `@capacitor/geolocation`, `@capacitor/haptics`, `@capacitor-community/keep-awake`, `@capacitor/filesystem`, `@capacitor/share`, `jspdf`.
- Produces: `createTawafState(mode: 'umrah_tawaf' | 'nafile_tawaf' | 'say')`, `processGpsPoint(state, point)`, `incrementManualLap(state)`, `undoLap(state)`, `toggleWuduPause(state)`, `exportCompletionPdf(session): Promise<Uint8Array>`.

- [ ] **Step 1: Write failing tests for angular Tawaf counting, Rukn al-Yamani trigger, indoor GPS drift rejection, Sa'y alternation, wudu pause, personal shavt dua & PDF export**
  In `tests/tawafEngine.test.ts`:
  - Simulate 1 full counter-clockwise circle around `(21.422487, 39.826206)` with `accuracy: 10` → asserts `completedLaps === 1`, `ruknYamaniTriggered === true`, and `lapDurations.length === 1`.
  - Feed noisy indoor readings (`accuracy: 65` and a 500m jump) → asserts `completedLaps` does NOT increment and `gpsWeakWarning === true` (Review Focus #1).
  - Toggle `"Abdestim bozuldu"` pause → subsequent points do not advance laps until resumed.
  - Simulate Safa → Merve → Safa points → asserts `completedLaps === 2` with alternating direction.
  - Assert `exportCompletionPdf(mockSession)` returns valid non-empty `%PDF-` bytes.

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run tests/tawafEngine.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement `tawafEngine.ts`, `pdfExport.ts`, `KaabaView2D3D.tsx` (lightweight SVG 2D + CSS 3D Kaaba with Top/Side angles), draggable 7-bead `TawafTasbih.tsx`, `TawafCounterScreen.tsx`, `CompletionModal.tsx`, and `HistoryScreen.tsx`**
  Include fixed top `"İhramdasınız — İhram Yasakları"` bar (when in Ihram), 4-item `"Mutlaka Yapılmalı"` card, `"Sadece Tavaf Başlat"` nafile mode, per-shavt personal dua editor, step/lap-time table, demo simulator toggle for testing at home, and automatic screen keep-awake during active session (released immediately on exit/pause; zero background GPS).

- [ ] **Step 4: Run tests**
  Run: `npx vitest run tests/tawafEngine.test.ts`
  Expected: PASS.

---

### Task 6: Duas Hub (`Umre | Hac`), Embedded Core Dua Audio + TTS, Full Offline Quran, Esma-ul Husna & Zikirmatik

**Files:**
- Create: `scripts/prepare-assets.mjs` (downloads/bundles open-license full 114-surah Quran JSON + core Arabic dua MP3/Opus audio clips + local Amiri/Scheherazade & IndoPak fonts into `src/data/quran/`, `public/audio/`, `public/fonts/`)
- Create: `src/data/duas.ts` (194+ sourced duas), `src/data/esma.ts` (99 Names of Allah with meaning & verse)
- Create: `src/services/audioPlayer.ts`, `src/components/AudioBar.tsx`
- Create: `src/features/duas/DuasScreen.tsx`, `src/features/duas/QuranScreen.tsx`, `src/features/duas/EsmaScreen.tsx`, `src/features/duas/ZikirmatikScreen.tsx`
- Create: `tests/duasQuranAudio.test.ts`

**Interfaces:**
- Consumes: `useApp()`, `storage`, `@capacitor/haptics`, `@capacitor-community/text-to-speech`.
- Produces: `DUAS_LIST`, `ESMA_LIST` (99 items), `audioPlayer.playEmbedded(assetId, rate)`, `audioPlayer.speakText(text, lang, rate)`, `audioPlayer.stop()`, `AudioBar` component.

- [ ] **Step 1: Bundle verified offline Quran (114 surahs / 6236 ayahs: Arabic + TR Diyanet meal + EN meal), core Arabic dua audio files (Telbiye, Niyet, Kâbe İlk Görüş, 1–7 Tavaf, Rükn-i Yemânî, Sa'y, Zemzem), and local Mushaf + IndoPak font files**
  Run `node scripts/prepare-assets.mjs` and verify all files exist locally under `src/data/quran/`, `public/audio/`, and `public/fonts/` with total size comfortably inside the `< 55 MB` APK budget.

- [ ] **Step 2: Write failing tests for 194+ duas, Umre|Hac tabs, 114 surahs offline, 99 Esma, Zikirmatik modes & audio playback rate**
  In `tests/duasQuranAudio.test.ts`: assert `DUAS_LIST.length >= 194` and every dua has `arabic`, `trPronunciation`, `trMeaning`, `enPronunciation`, `enMeaning`, `source`; assert `Umre | Hac` tab filter works; assert bundled Quran index has `114` surahs and Surah 1 has `7` ayahs; assert `ESMA_LIST.length === 99` with verse references; assert Zikirmatik supports 33-count auto-advance (`Sübhanallah → Elhamdülillah → Allâhü Ekber`), free counter, and 99-name sequential mode; assert `audioPlayer` prefers embedded audio for core dua IDs and supports `0.75x–1.5x` speed.

- [ ] **Step 3: Run test to verify failure**
  Run: `npx vitest run tests/duasQuranAudio.test.ts`
  Expected: FAIL.

- [ ] **Step 4: Implement `duas.ts`, `esma.ts`, `audioPlayer.ts`, `AudioBar.tsx`, and the 4 screens (`DuasScreen`, `QuranScreen` with `- TT +` & Mushaf/IndoPak switcher, `EsmaScreen`, `ZikirmatikScreen`)**

- [ ] **Step 5: Run tests**
  Run: `npx vitest run tests/duasQuranAudio.test.ts`
  Expected: PASS.

---

### Task 7: Offline Mecca/Medina Vector Map, 47 Siyer Sites, "Beni Otele Götür" & Gate/Locker Recorder

**Files:**
- Create: `src/data/mapData.ts` (Masjid al-Haram gates/POIs, Masjid al-Nabawi POIs, Mekke/Medine parking, categorized pins: `kapilar`, `kadin_wc`, `wc`, `abdest`, `zemzem`, `saglik`, `otobus`, `market_yemek`, `otopark`)
- Create: `src/data/siyerPlaces.ts` (47 Siyer & holy sites with coordinates, sectioned TOC `topics[]`, sources, audio narration)
- Create: `src/features/map/MapScreen.tsx`, `src/features/map/SiyerDetailScreen.tsx`, `src/features/map/HotelFinderScreen.tsx`, `src/features/map/SpotRecorderScreen.tsx`
- Create: `tests/mapAndSiyer.test.ts`

**Interfaces:**
- Consumes: `useApp()`, `storage`, `AudioBar`, `@capacitor/geolocation`, `@capacitor/camera`.
- Produces: `MAP_POIS`, `SIYER_PLACES` (47 items), `calculateDistanceAndBearing(from, to): { meters: number; bearingDeg: number }`.

- [ ] **Step 1: Write failing tests for 47 Siyer places, offline vector map filters (including `Kadın WC`), hotel compass distance math & denied-GPS fallback**
  In `tests/mapAndSiyer.test.ts`: assert `SIYER_PLACES.length === 47` and includes `Kâbe`, `Mescid-i Nebevî`, `Bedir`, `Hayber`, `Taif`, `Hendek`, `Hicret`, `Eris Kuyusu`, each with non-empty `topics[]` and `source`; assert `MAP_POIS` has entries for `kadin_wc`, `abdest`, `zemzem`, `saglik`, `otobus`, `market_yemek`, `otopark`; assert `calculateDistanceAndBearing` computes accurate meter distance and compass bearing; assert `MapScreen` renders full offline vector map when `navigator.onLine === false` without errors.

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run tests/mapAndSiyer.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement `mapData.ts`, `siyerPlaces.ts`, interactive pan/zoom offline SVG vector map (plus optional online OSM overlay toggle), `SiyerDetailScreen` with jumpable TOC & section audio, `HotelFinderScreen` ("Beni Otele Götür"), and `SpotRecorderScreen` (photo + GPS + note saved to IndexedDB)**

- [ ] **Step 4: Run tests**
  Run: `npx vitest run tests/mapAndSiyer.test.ts`
  Expected: PASS.

---

### Task 8: Checklists, Trip Planner, Offline Document Vault, Personal Notebooks, Multi-Currency Budget & Road-Trip Guide

**Files:**
- Create: `src/data/checklists.ts`, `src/data/programs.ts`, `src/data/roadTrip.ts`, `src/data/officialLinks.ts`
- Create: `src/features/travel/ChecklistScreen.tsx`, `src/features/travel/PlannerScreen.tsx`, `src/features/travel/VaultScreen.tsx`, `src/features/travel/NotebooksScreen.tsx`, `src/features/travel/BudgetScreen.tsx`, `src/features/travel/RoadTripScreen.tsx`, `src/features/travel/CalmHoursScreen.tsx`, `src/features/travel/OfficialLinksScreen.tsx`
- Create: `tests/travelTools.test.ts`

**Interfaces:**
- Consumes: `useApp()`, `storage`, `@capacitor/camera`, `notifications`.
- Produces: `calculateTripBudget(items, travelers, targetCurrency, rates): { total, perPerson, officialFees }`, `generateItinerary(startDate, meccaDays, medinaDays, firstCity, targetUmrahs)`.

- [ ] **Step 1: Write failing tests for checklists (mandatory hints + tabs), multi-currency budget math, itinerary generator, vault local storage & 11-stage road-trip route**
  In `tests/travelTools.test.ts`: assert checklist includes `6 ay pasaport`, `Menenjit aşısı`, `2 takım ihram`, plus tabs `Manevi Hazırlık`, `Kadınlara Özel`, and `Otelden Çıkış`; assert `calculateTripBudget` accurately converts `TRY/SAR/USD/EUR` and splits per-person total; assert `generateItinerary` produces exact day count matching `meccaDays + medinaDays`; assert ready 7-day & 10-day Umrah templates exist; assert road-trip route has 11 stages + Mecca/Medina parking entries (`Kudai`, `Rusaifa`, etc.).

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run tests/travelTools.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement all 4 data modules and all 8 travel screens**
  Ensure Offline Document Vault stores user-selected images/PDFs strictly in local IndexedDB (`storage.setBlob`) and opens them instantly offline; Notebooks screen unifies Personal Dua Book, Ravza Selam List, and Umrah Journal; Planner includes Ravza (Nusuk) appointment countdown/alarm.

- [ ] **Step 4: Run tests**
  Run: `npx vitest run tests/travelTools.test.ts`
  Expected: PASS.

---

### Task 9: SOS / "Kayboldum", 3-Language Emergency ID, Phrase Cards & Translation, Offline Q&A Assistant, Serverless Family Code & eSIM Guide

**Files:**
- Create: `src/data/phrases.ts`, `src/data/esimGuide.ts`
- Create: `src/services/familyCode.ts`, `src/services/offlineAssistant.ts`
- Create: `src/features/assist/SosScreen.tsx`, `src/features/assist/PhrasesTranslateScreen.tsx`, `src/features/assist/AssistantScreen.tsx`, `src/features/assist/FamilyCommunityScreen.tsx`, `src/features/assist/EsimGuideScreen.tsx`, `src/features/assist/SettingsScreen.tsx`
- Create: `tests/assistAndSos.test.ts`

**Interfaces:**
- Consumes: `useApp()`, `storage`, `AudioBar`, `library.ts`, `guides.ts`, `@capacitor/share`.
- Produces: `encodeFamilyPin(code, label, lat, lng): string`, `decodeFamilyPin(encoded): FamilyPin | null`, `answerOfflineQuestion(query, madhhab, lang): AssistantAnswer`.

- [ ] **Step 1: Write failing tests for SOS numbers, 3-language ID card, offline Q&A assistant, serverless Family Code round-trip & offline fallbacks**
  In `tests/assistAndSos.test.ts`: assert `SosScreen` renders one-tap dial links for `911`, `937`, `993`, `998`, `920004166` and Diyanet/Consulate + 3-language (`AR/EN/TR`) Emergency ID; assert `encodeFamilyPin` → `decodeFamilyPin` round-trips cleanly with zero network calls; assert `answerOfflineQuestion('tavafta abdest bozulursa', 'hanefi', 'tr')` returns a sourced answer offline; assert `EsimGuideScreen` has zero in-app checkout/payment controls; assert `PhrasesTranslateScreen` works offline with large-print Arabic cards when `navigator.onLine === false`.

- [ ] **Step 2: Run test to verify failure**
  Run: `npx vitest run tests/assistAndSos.test.ts`
  Expected: FAIL.

- [ ] **Step 3: Implement `phrases.ts`, `esimGuide.ts`, `familyCode.ts`, `offlineAssistant.ts`, and all 6 assist/settings screens**
  Ensure `SettingsScreen` provides TR/EN switcher, Light/Dark switcher, Madhhab & Gender/Special Mode, 4 font sizes, Mushaf/IndoPak Arabic font, opt-in notifications, optional BYOK AI key, and one-tap local data backup/reset.

- [ ] **Step 4: Run tests**
  Run: `npx vitest run tests/assistAndSos.test.ts`
  Expected: PASS.

---

### Task 10: Full Integration Audit, Airplane-Mode Verification & Final Android APK Build

**Files:**
- Modify: `src/App.tsx` (verify all routes, error boundaries, zero dead links, zero console errors)
- Create: `tests/e2eSmoke.test.tsx` (renders every single route in TR & EN, Light & Dark, and offline mode)
- Output: `./Refik-Hac-Umre-Arkadasi.apk`

**Interfaces:**
- Consumes: All modules from Tasks 1–9.
- Produces: Verified, installable Android APK (`Refik-Hac-Umre-Arkadasi.apk`).

- [ ] **Step 1: Write comprehensive smoke test covering every route in TR/EN, Light/Dark, and offline mode**
  In `tests/e2eSmoke.test.tsx`: iterate through every `AppRoute` in `AllFeaturesModal`, render with `navigator.onLine = false` in both TR/Light and EN/Dark, and assert zero uncaught errors, zero empty screens, and zero forbidden text (`Premium`, `Abonelik`, `Reklam`).

- [ ] **Step 2: Run full test suite and TypeScript typecheck**
  Run: `npx tsc --noEmit` and `npx vitest run`
  Expected: 0 TypeScript errors, 100% tests PASS.

- [ ] **Step 3: Build production web bundle, sync Capacitor Android, generate launcher icon (navy & gold Refik emblem), and compile final Android APK**
  Run: `npm run build`, `npx cap sync android`, `android\gradlew.bat assembleRelease`, and copy output APK to `./Refik-Hac-Umre-Arkadasi.apk`.

- [ ] **Step 4: Verify all `Bitti ne demek` criteria**
  Confirm: (1) APK exists and size `< 55 MB`; (2) `AndroidManifest.xml` passes strict permission test; (3) visually inspect running app in browser across Home, Guides, Tawaf Counter (2D/3D + Tasbih), Duas, Quran, Offline Map, and SOS in Light/Dark & TR/EN to confirm polished layout with zero overflow or broken buttons.
