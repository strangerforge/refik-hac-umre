import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  RotateCcw,
  Undo2,
  Droplets,
  ShieldAlert,
  Navigation,
  Sparkles,
  CheckCircle2,
  Edit3,
  BatteryCharging,
} from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { KeepAwake } from '@capacitor-community/keep-awake';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { storage } from '../../services/storage';
import {
  createTawafState,
  incrementManualLap,
  incrementStep,
  processGpsPoint,
  toggleWuduPause,
  undoLap,
  haversineMeters,
  KAABA_CENTER,
  type CounterMode,
  type TawafEngineState,
} from '../../services/tawafEngine';
import { formatDistance } from '../../data/mapData';
import { KaabaView2D3D } from './KaabaView2D3D';
import { TawafTasbih } from './TawafTasbih';
import { CompletionModal } from './CompletionModal';
import { AudioBar } from '../../components/AudioBar';
import type { WorshipSessionRecord } from '../../types/app';

const DEFAULT_SHAVT_DUAS = [
  {
    arabic: 'سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ',
    tr: 'Sübhânallâhi vel-hamdü lillâhi ve lâ ilâhe illallâhü vallâhü ekber.',
    en: 'Subhanallahi wal-hamdulillahi wa la ilaha illallahu wallahu akbar.',
    meaningTr: 'Allah bütün noksan sıfatlardan münezzehtir; hamd Allah’a mahsustur; Allah’tan başka ilah yoktur ve Allah en büyüktür.',
    meaningEn: 'Glory be to Allah, all praise is due to Allah, there is no god except Allah, and Allah is the Greatest.',
    audioId: 'tavaf_1',
  },
  {
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ',
    tr: 'Allâhümme innî es’elükel-afve vel-âfiyete fid-dünyâ vel-âhireh.',
    en: 'Allahumma inni as’alukal-afwa wal-afiyata fid-dunya wal-akhirah.',
    meaningTr: 'Allah’ım! Senden dünya ve ahirette af ve afiyet dilerim.',
    meaningEn: 'O Allah, I ask You for pardon and wellbeing in this world and the Hereafter.',
    audioId: 'tavaf_2',
  },
  {
    arabic: 'اللَّهُمَّ اجْعَلْهُ حَجًّا مَبْرُورًا وَذَنْبًا مَغْفُورًا وَسَعْيًا مَشْكُورًا',
    tr: 'Allâhümmec’alhü haccen mebrûran ve zenben mağfûran ve sa’yen meşkûrâ.',
    en: 'Allahummaj’alhu hajjan mabruran wa dhanban maghfuran wa sa’yan mashkura.',
    meaningTr: 'Allah’ım! Bu ibadeti makbul, günahları bağışlanmış ve gayreti karşılık bulmuş eyle.',
    meaningEn: 'O Allah, make this an accepted pilgrimage, forgiven sins, and appreciated striving.',
    audioId: 'tavaf_3',
  },
  {
    arabic: 'اللَّهُمَّ اغْفِرْ وَارْحَمْ وَاعْفُ عَمَّا تَعْلَمُ إِنَّكَ أَنْتَ الْأَعَزُّ الْأَكْرَمُ',
    tr: 'Allâhümmağfir verham va’fü ammâ ta’lem inneke entel-eazzül-ekrem.',
    en: 'Allahummaghfir warham wa’fu amma ta’lam innaka antal-A’azzul-Akram.',
    meaningTr: 'Allah’ım! Bağışla, merhamet et, bildiğin kusurlarımızı affet; şüphesiz en yüce ve en keremli Sensin.',
    meaningEn: 'O Allah, forgive, have mercy, and pardon what You know; You are the Most Mighty, Most Generous.',
    audioId: 'tavaf_4',
  },
  {
    arabic: 'اللَّهُمَّ أَظِلَّنِي تَحْتَ ظِلِّ عَرْشِكَ يَوْمَ لَا ظِلَّ إِلَّا ظِلُّكَ',
    tr: 'Allâhümme ezıllenî tahte zılli arşike yevme lâ zılle illâ zıllük.',
    en: 'Allahumma adhillani tahta dhilli arshika yawma la dhilla illa dhilluk.',
    meaningTr: 'Allah’ım! Senin gölgenden başka gölgenin bulunmadığı günde beni arşının gölgesinde gölgelendir.',
    meaningEn: 'O Allah, shade me under the shade of Your Throne on the Day when there is no shade except Yours.',
    audioId: 'tavaf_5',
  },
  {
    arabic: 'اللَّهُمَّ قَنِّعْنِي بِمَا رَزَقْتَنِي وَبَارِكْ لِي فِيهِ',
    tr: 'Allâhümme kanni’nî bimâ rezaktenî ve bârik lî fîh.',
    en: 'Allahumma qanni’ni bima razaqtani wa barik li fih.',
    meaningTr: 'Allah’ım! Bana verdiğin rızka beni kanaatkâr kıl ve onu benim için bereketli eyle.',
    meaningEn: 'O Allah, make me content with what You have provided me and bless it for me.',
    audioId: 'tavaf_6',
  },
  {
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ إِيمَانًا كَامِلًا وَيَقِينًا صَادِقًا وَرِزْقًا وَاسِعًا',
    tr: 'Allâhümme innî es’elüke îmânen kâmilen ve yakînen sâdıkan ve rızkan vâsiâ.',
    en: 'Allahumma inni as’aluka imanan kamilan wa yaqinan sadiqan wa rizqan wasi’a.',
    meaningTr: 'Allah’ım! Senden kâmil iman, sadık yakin ve geniş helal rızık dilerim.',
    meaningEn: 'O Allah, I ask You for complete faith, true certainty, and abundant provision.',
    audioId: 'tavaf_7',
  },
];

export function TawafCounterScreen({ initialMode = 'umrah_tawaf' }: { initialMode?: CounterMode }) {
  const { settings, isInIhram, navigate, addSession } = useApp();
  const { lang, t } = useTranslation();

  const [mode, setMode] = useState<CounterMode>(initialMode);
  const [engine, setEngine] = useState<TawafEngineState>(() => createTawafState(initialMode));
  const [gpsActive, setGpsActive] = useState(false);
  const [gpsStatusMsg, setGpsStatusMsg] = useState('');
  const [showMap, setShowMap] = useState(true);
  const [showRuknToast, setShowRuknToast] = useState(false);
  const [completedSession, setCompletedSession] = useState<WorshipSessionRecord | null>(null);
  const [personalDuas, setPersonalDuas] = useState<Record<number, string>>(() =>
    storage.get<Record<number, string>>('shavt_personal_duas', {})
  );
  const [editingDua, setEditingDua] = useState(false);
  const [duaDraft, setDuaDraft] = useState('');
  const [pendingConfirm, setPendingConfirm] = useState<{
    kind: 'reset' | 'mode';
    nextMode?: CounterMode;
  } | null>(null);
  const [showTestTools, setShowTestTools] = useState(false);
  const [showTips, setShowTips] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [specialStateAcknowledged, setSpecialStateAcknowledged] = useState(false);
  const [pendingSpecialAction, setPendingSpecialAction] = useState<(() => void) | null>(null);
  const watchIdRef = useRef<string | null>(null);
  const demoStepRef = useRef(0);
  const completionHandledRef = useRef(false);
  const lastStepTsRef = useRef(0);

  const currentShavtIndex = Math.min(6, engine.completedLaps);
  const activeDua = DEFAULT_SHAVT_DUAS[currentShavtIndex];
  const distanceToKaabaMeters =
    mode !== 'say' && engine.lastValidPoint
      ? Math.round(
          haversineMeters(
            engine.lastValidPoint.lat,
            engine.lastValidPoint.lng,
            KAABA_CENTER.lat,
            KAABA_CENTER.lng
          )
        )
      : null;
  const isNearKaaba = distanceToKaabaMeters !== null && distanceToKaabaMeters <= 250;

  const guardSpecialState = (action: () => void) => {
    if (
      settings.gender === 'female' &&
      settings.femaleSpecialMode &&
      mode !== 'say' &&
      !specialStateAcknowledged
    ) {
      setPendingSpecialAction(() => action);
      return;
    }
    action();
  };

  // Keep screen awake + foreground indoor accelerometer step counter ONLY while on active counter screen
  useEffect(() => {
    KeepAwake.keepAwake().catch(() => undefined);
    const onMotion = (e: DeviceMotionEvent) => {
      const a = e.accelerationIncludingGravity;
      if (!a) return;
      const mag = Math.sqrt((a.x ?? 0) ** 2 + (a.y ?? 0) ** 2 + (a.z ?? 0) ** 2);
      const now = Date.now();
      if (mag > 12.2 && now - lastStepTsRef.current > 420) {
        lastStepTsRef.current = now;
        setEngine((prev) => incrementStep(prev, 1));
      }
    };
    window.addEventListener('devicemotion', onMotion);
    return () => {
      window.removeEventListener('devicemotion', onMotion);
      KeepAwake.allowSleep().catch(() => undefined);
      if (watchIdRef.current) {
        Geolocation.clearWatch({ id: watchIdRef.current }).catch(() => undefined);
        watchIdRef.current = null;
      }
    };
  }, []);

  // Live running stopwatch (MM:SS) — auto-pauses on Wudu Pause or completion (7/7)
  useEffect(() => {
    if (engine.isPaused || engine.completedLaps >= engine.targetLaps) return;
    const id = window.setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [engine.isPaused, engine.completedLaps, engine.targetLaps]);

  const formattedStopwatch = `${String(Math.floor(elapsedSeconds / 60)).padStart(2, '0')}:${String(
    elapsedSeconds % 60
  ).padStart(2, '0')}`;

  // Trigger completion modal & save history ONCE when reaching 7/7 (no re-open loop on close)
  useEffect(() => {
    if (engine.completedLaps < engine.targetLaps) {
      completionHandledRef.current = false;
      return;
    }
    if (engine.completedLaps >= engine.targetLaps && !completionHandledRef.current) {
      completionHandledRef.current = true;
      Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => undefined);
      const now = Date.now();
      const record: WorshipSessionRecord = {
        id: `sess-${now}`,
        mode,
        startedAt: new Date(engine.startedAt).toISOString(),
        completedAt: new Date(now).toISOString(),
        durationSeconds: Math.max(1, Math.round((now - engine.startedAt) / 1000)),
        tawafLaps: mode === 'say' ? 0 : engine.completedLaps,
        sayLaps: mode === 'say' ? engine.completedLaps : 0,
        stepsCount: engine.stepsCount,
        lapDurations: engine.lapDurations,
      };
      addSession(record);
      setCompletedSession(record);
    }
  }, [engine.completedLaps, engine.targetLaps, engine.startedAt, engine.stepsCount, engine.lapDurations, mode, addSession]);

  // Haptic alert on Rukn al-Yamani or completed lap
  useEffect(() => {
    if (engine.justHitRuknYamani) {
      setShowRuknToast(true);
      Haptics.impact({ style: ImpactStyle.Medium }).catch(() => undefined);
    }
    if (engine.justCompletedLap) {
      Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => undefined);
    }
  }, [engine.justHitRuknYamani, engine.justCompletedLap]);

  const applyModeSwitch = (nextMode: CounterMode) => {
    if (watchIdRef.current) {
      Geolocation.clearWatch({ id: watchIdRef.current }).catch(() => undefined);
      watchIdRef.current = null;
      setGpsActive(false);
    }
    completionHandledRef.current = false;
    demoStepRef.current = 0;
    setMode(nextMode);
    setEngine(createTawafState(nextMode));
    setElapsedSeconds(0);
    setCompletedSession(null);
    setShowRuknToast(false);
    setPendingConfirm(null);
  };

  const switchMode = (nextMode: CounterMode) => {
    if (nextMode === mode) return;
    if (engine.completedLaps > 0 && engine.completedLaps < engine.targetLaps) {
      setPendingConfirm({ kind: 'mode', nextMode });
      return;
    }
    applyModeSwitch(nextMode);
  };

  const requestReset = () => {
    if (engine.completedLaps > 0 && engine.completedLaps < engine.targetLaps) {
      setPendingConfirm({ kind: 'reset' });
      return;
    }
    completionHandledRef.current = false;
    demoStepRef.current = 0;
    setEngine(createTawafState(mode));
    setElapsedSeconds(0);
    setCompletedSession(null);
    setPendingConfirm(null);
  };

  const toggleGps = async () => {
    if (gpsActive) {
      if (watchIdRef.current) {
        await Geolocation.clearWatch({ id: watchIdRef.current }).catch(() => undefined);
        watchIdRef.current = null;
      }
      setGpsActive(false);
      setGpsStatusMsg('');
      return;
    }

    try {
      const perm = await Geolocation.requestPermissions();
      if (perm.location === 'denied') {
        setGpsStatusMsg(
          lang === 'tr'
            ? 'Konum izni verilmedi. Elle sayım veya 7 boncuklu tesbihle devam edebilirsiniz.'
            : 'Location denied. Continue with manual tap or 7-bead tasbih.'
        );
        return;
      }
      const id = await Geolocation.watchPosition(
        { enableHighAccuracy: true, timeout: 10000 },
        (pos, err) => {
          if (err || !pos) {
            if (watchIdRef.current) {
              Geolocation.clearWatch({ id: watchIdRef.current }).catch(() => undefined);
              watchIdRef.current = null;
            }
            setGpsActive(false);
            setGpsStatusMsg(
              lang === 'tr'
                ? 'GPS sinyali alınamadı veya kesildi. Elle sayım veya 7 boncuklu tesbihle devam edebilirsiniz.'
                : 'GPS signal lost or unavailable. Continue with manual tap or 7-bead tasbih.'
            );
            return;
          }
          setEngine((prev) =>
            processGpsPoint(prev, {
              lat: pos.coords.latitude,
              lng: pos.coords.longitude,
              accuracy: pos.coords.accuracy ?? 20,
              timestamp: pos.timestamp || Date.now(),
            })
          );
        }
      );
      watchIdRef.current = id;
      setGpsActive(true);
      setGpsStatusMsg(
        lang === 'tr'
          ? 'GPS otomatik sayım açık (yalnızca bu ekran açıkken).'
          : 'GPS auto-counter active (foreground only).'
      );
    } catch {
      setGpsStatusMsg(
        lang === 'tr'
          ? 'GPS sensörü kullanılamıyor — elle veya tesbihle sayabilirsiniz.'
          : 'GPS unavailable — use manual or bead counter.'
      );
    }
  };

  const runDemoStep = () => {
    demoStepRef.current += 1;
    const i = demoStepRef.current;
    // 60-degree counter-clockwise steps (6 clicks = 1 full 360° lap)
    const rad = -Math.PI / 4 + (i / 6) * 2 * Math.PI;
    setEngine((prev) =>
      processGpsPoint(prev, {
        lat: KAABA_CENTER.lat + 0.00035 * Math.sin(rad),
        lng: KAABA_CENTER.lng + 0.00035 * Math.cos(rad),
        accuracy: 8,
        timestamp: Date.now() + i * 5000,
      })
    );
  };

  const handleSavePersonalDua = () => {
    const next = { ...personalDuas, [currentShavtIndex + 1]: duaDraft.trim() };
    setPersonalDuas(next);
    storage.set('shavt_personal_duas', next);
    setEditingDua(false);
  };

  return (
    <div className="space-y-3">
      {/* Sticky Ihram Prohibitions Reminder Bar */}
      {isInIhram && (
        <button
          type="button"
          onClick={() => navigate('ihram_checker')}
          className="flex w-full items-center justify-between rounded-xl border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] px-3 py-2 text-xs font-bold text-[var(--text-primary)]"
        >
          <span className="flex items-center gap-1.5">
            <ShieldAlert className="h-4 w-4 text-[var(--badge-farz)]" />
            {lang === 'tr' ? 'İhramdasınız — İhram Yasakları' : 'You are in Ihram — Prohibitions'}
          </span>
          <span>→</span>
        </button>
      )}

      {/* Special State Mode Gentle Fiqh Notice */}
      {settings.gender === 'female' && settings.femaleSpecialMode && mode !== 'say' && (
        <div
          role="note"
          className="refik-card border-[var(--badge-farz)] bg-[var(--badge-farz)]/10 p-3 text-xs leading-relaxed"
        >
          <p className="font-bold text-[var(--badge-farz)]">
            {lang === 'tr' ? 'Özel Hâl Modu Açık' : 'Special State Mode Active'}
          </p>
          <p className="mt-0.5">
            {lang === 'tr'
              ? 'Diyanet esaslı fıkha göre özel hâlde Kâbe tavafı temizleninceye kadar bekletilir; dua, zikir ve telbiye ise serbesttir.'
              : 'According to fiqh, Tawaf of the Kaaba awaits purity; duas, dhikr, and Talbiyah remain permitted.'}
          </p>
        </div>
      )}

      {/* Special State Mode Confirmation Modal Before Starting Tawaf */}
      {pendingSpecialAction && (
        <div
          role="dialog"
          aria-modal="true"
          className="refik-card refik-fade-slide space-y-2.5 border-2 border-[var(--badge-farz)] p-4 text-xs"
        >
          <p className="text-sm font-bold text-[var(--badge-farz)]">
            {lang === 'tr' ? 'Tavaf Öncesi Hatırlatma' : 'Reminder Before Tawaf'}
          </p>
          <p className="leading-relaxed">
            {lang === 'tr'
              ? 'Özel Hâl Modunuz açık görünüyor. Kâbe tavafı için temizlik şarttır; isterseniz dualar bölümüne geçebilir veya deneme/başkası için sayıma devam edebilirsiniz.'
              : 'Your Special State Mode is enabled. Purity is required for actual Tawaf; you may switch to Duas or continue for practice/helping someone else.'}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setPendingSpecialAction(null);
                navigate('duas');
              }}
              className="refik-navy-btn flex-1 py-2 font-bold"
            >
              {lang === 'tr' ? 'Dualara Git' : 'Go to Duas'}
            </button>
            <button
              type="button"
              onClick={() => {
                const fn = pendingSpecialAction;
                setSpecialStateAcknowledged(true);
                setPendingSpecialAction(null);
                fn();
              }}
              className="refik-gold-btn flex-1 py-2 font-bold"
            >
              {lang === 'tr' ? 'Devam Et' : 'Continue'}
            </button>
          </div>
        </div>
      )}

      {/* Mode Tabs: Umre Tavaf | Nafile Tavaf | Sa'y */}
      <div className="grid grid-cols-3 gap-1.5">
        {[
          { id: 'umrah_tawaf' as const, tr: 'Umre Tavafı', en: 'Umrah Tawaf' },
          { id: 'nafile_tawaf' as const, tr: 'Sadece Tavaf', en: 'Nafl Tawaf' },
          { id: 'say' as const, tr: 'Sa’y (7 Tur)', en: 'Sa’y (7 Laps)' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => switchMode(tab.id)}
            className={`min-h-[40px] rounded-xl px-1.5 py-2 text-xs font-bold transition-colors ${
              mode === tab.id
                ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)] shadow-sm'
                : 'refik-card'
            }`}
          >
            {tab[lang]}
          </button>
        ))}
      </div>

      {/* P0 Safety Guard: Confirm before losing active lap progress */}
      {pendingConfirm && (
        <div
          role="alert"
          className="refik-card refik-fade-slide space-y-2.5 border-[var(--badge-farz)] p-3.5 text-xs"
        >
          <p className="font-bold text-[var(--badge-farz)]">
            {pendingConfirm.kind === 'reset'
              ? lang === 'tr'
                ? `${engine.completedLaps}. şavttasınız. Sayacı sıfırlamak istediğinizden emin misiniz?`
                : `You are on lap ${engine.completedLaps}. Reset counter?`
              : lang === 'tr'
              ? `${engine.completedLaps}. şavttasınız. Mod değiştirirseniz mevcut sayaç sıfırlanır.`
              : `You are on lap ${engine.completedLaps}. Switching mode resets current progress.`}
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPendingConfirm(null)}
              className="refik-card flex-1 py-2 font-bold"
            >
              {t('cancel')}
            </button>
            <button
              type="button"
              onClick={() =>
                pendingConfirm.kind === 'mode' && pendingConfirm.nextMode
                  ? applyModeSwitch(pendingConfirm.nextMode)
                  : (() => {
                      completionHandledRef.current = false;
                      demoStepRef.current = 0;
                      setEngine(createTawafState(mode));
                      setElapsedSeconds(0);
                      setCompletedSession(null);
                      setPendingConfirm(null);
                    })()
              }
              className="flex-1 rounded-xl bg-[var(--danger)] py-2 font-bold text-white"
            >
              {lang === 'tr' ? 'Evet, Devam Et' : 'Yes, Continue'}
            </button>
          </div>
        </div>
      )}

      {/* Main Counter + Vertical 7-Bead Tasbih Row */}
      <div className="flex items-stretch gap-2.5">
        <div className="min-w-0 flex-1 space-y-2.5">
          {/* Dark Navy Main Shavt Card */}
          <section
            className={`refik-navy-card p-4 transition-all ${
              mode !== 'say' && engine.lapProgressPct >= 75
                ? 'ring-2 ring-[var(--accent-gold)]/75'
                : ''
            }`}
          >
            <div className="flex items-center justify-between text-xs opacity-80">
              <span>{lang === 'tr' ? 'ŞU AN' : 'CURRENT'}</span>
              <div className="flex items-center gap-2">
                <span
                  data-testid="tawaf-stopwatch"
                  className="rounded-full bg-white/15 px-2 py-0.5 font-mono text-[11px] font-bold text-[var(--accent-gold)] tabular-nums"
                >
                  ⏱ {formattedStopwatch}
                </span>
                <span className="text-[var(--accent-gold)]">
                  {lang === 'tr' ? 'Ekran açık' : 'Keep-awake ON'}
                </span>
              </div>
            </div>

            <div className="mt-1 flex items-baseline justify-between gap-2">
              <p className="text-3xl font-extrabold tabular-nums text-[var(--accent-gold)]">
                {Math.min(7, engine.completedLaps + 1)}. {lang === 'tr' ? 'şavt' : 'lap'}
                <span className="ml-1 text-base font-normal text-white/70">/ 7</span>
              </p>
              <button
                type="button"
                onClick={() => setShowMap(!showMap)}
                className="shrink-0 rounded-lg bg-white/10 px-2.5 py-1 text-xs font-semibold"
              >
                {showMap
                  ? lang === 'tr'
                    ? 'Harita gizle'
                    : 'Hide map'
                  : lang === 'tr'
                  ? 'Harita aç'
                  : 'Show map'}
              </button>
            </div>

            <p className="mt-1 text-xs tabular-nums opacity-85">
              {lang === 'tr'
                ? `Tamamlanan: ${engine.completedLaps}/7 · Tur %${engine.lapProgressPct} · ${engine.stepsCount} adım`
                : `Done: ${engine.completedLaps}/7 · Lap ${engine.lapProgressPct}% · ${engine.stepsCount} steps`}
            </p>

            {/* Live Distance-to-Kaaba Badge */}
            {distanceToKaabaMeters !== null && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-1 rounded-xl bg-white/10 px-2.5 py-1.5 text-[11px]">
                <span className="font-semibold text-white/90 tabular-nums">
                  {lang === 'tr'
                    ? `Kâbe’ye ~${formatDistance(distanceToKaabaMeters, lang)}`
                    : `~${formatDistance(distanceToKaabaMeters, lang)} from Kaaba`}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    isNearKaaba
                      ? 'bg-[var(--success)] text-white'
                      : 'bg-[var(--accent-gold)]/25 text-[var(--accent-gold)]'
                  }`}
                >
                  {isNearKaaba
                    ? lang === 'tr'
                      ? 'Alanda'
                      : 'In Mataf'
                    : lang === 'tr'
                    ? 'Uzakta'
                    : 'Away'}
                </span>
              </div>
            )}

            {/* 7-segment progress bar */}
            <div className="mt-2.5 grid grid-cols-7 gap-1">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <div
                  key={n}
                  className={`h-2 rounded-full ${
                    n <= engine.completedLaps ? 'bg-[var(--accent-gold)]' : 'bg-white/20'
                  }`}
                />
              ))}
            </div>

            {/* GPS & Manual Controls */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => guardSpecialState(() => void toggleGps())}
                className={`flex flex-1 items-center justify-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold ${
                  gpsActive ? 'bg-[var(--success)] text-white' : 'refik-gold-btn'
                }`}
              >
                <Navigation className="h-3.5 w-3.5" />
                <span>
                  {gpsActive
                    ? lang === 'tr'
                      ? 'GPS Aktif'
                      : 'GPS ON'
                    : lang === 'tr'
                    ? 'GPS Başlat'
                    : 'Start GPS'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setEngine((prev) => toggleWuduPause(prev))}
                className={`flex items-center gap-1 rounded-xl px-2.5 py-2 text-xs font-bold ${
                  engine.isPaused ? 'bg-[var(--badge-vacip)] text-white' : 'bg-white/15 text-white'
                }`}
              >
                {engine.isPaused ? <Play className="h-3.5 w-3.5" /> : <Droplets className="h-3.5 w-3.5" />}
                <span>
                  {engine.isPaused
                    ? lang === 'tr'
                      ? 'Devam Et'
                      : 'Resume'
                    : lang === 'tr'
                    ? 'Abdest Mola'
                    : 'Wudu Pause'}
                </span>
              </button>
            </div>
          </section>

          {/* Weak GPS indoor notice */}
          {(engine.gpsWeakWarning || gpsStatusMsg) && (
            <div className="rounded-xl border border-[var(--badge-vacip)] bg-[var(--badge-vacip)]/10 p-2.5 text-xs">
              {engine.gpsWeakWarning
                ? lang === 'tr'
                  ? 'Kapalı alanda GPS sinyali zayıfladı (>35m). Yanlış sayım engellendi; elle düğme veya sağdaki 7 boncuklu tesbihle devam edebilirsiniz.'
                  : 'Weak indoor GPS (>35m). False laps blocked; use manual button or 7-bead tasbih.'
                : gpsStatusMsg}
            </div>
          )}

          {/* Big Manual +1 & Undo + Rukn al-Yamani Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                guardSpecialState(() => setEngine((prev) => incrementManualLap(prev)))
              }
              className="refik-gold-btn col-span-2 py-3 text-sm shadow"
            >
              {mode === 'say'
                ? lang === 'tr'
                  ? '+1 Geçişi Tamamladım'
                  : '+1 Completed Traversal'
                : lang === 'tr'
                ? '+1 Şavtı Tamamladım'
                : '+1 Completed Circuit'}
            </button>
            <button
              type="button"
              onClick={() => setEngine((prev) => undoLap(prev))}
              className="refik-card flex items-center justify-center gap-1 py-2 text-xs font-bold"
            >
              <Undo2 className="h-3.5 w-3.5" />
              <span>{lang === 'tr' ? 'Geri Al' : 'Undo'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowRuknToast(true);
                Haptics.impact({ style: ImpactStyle.Medium }).catch(() => undefined);
              }}
              className="refik-card flex items-center justify-center gap-1 py-2 text-xs font-bold text-[var(--accent-gold-text)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>{lang === 'tr' ? 'Rükn-i Yemânî' : 'Rukn Yamani'}</span>
            </button>
          </div>

          {/* Subtle Reset, Tips & Collapsible Home Test Row */}
          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setShowTestTools((v) => !v)}
                className="underline opacity-75"
              >
                {lang === 'tr' ? 'Evde deneme' : 'Home practice'}
              </button>
              <button
                type="button"
                onClick={() => setShowTips((v) => !v)}
                className="inline-flex items-center gap-1 underline opacity-75"
              >
                <BatteryCharging className="h-3.5 w-3.5" />
                <span>{lang === 'tr' ? 'Pil/Ses' : 'Tips'}</span>
              </button>
            </div>
            <button
              type="button"
              onClick={requestReset}
              className="flex items-center gap-1 underline"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{t('reset')}</span>
            </button>
          </div>

          {showTips && (
            <div className="refik-card refik-fade-slide space-y-1 p-2.5 text-[11px] leading-relaxed text-[var(--text-secondary)]">
              <p>
                {lang === 'tr'
                  ? '• Tavafta ekran kapanıyorsa: Telefon Ayarları → Uygulamalar → Refik → Pil → "Kısıtlama yok" seçin.'
                  : '• If screen sleeps during Tawaf: Settings → Apps → Refik → Battery → "Unrestricted".'}
              </p>
              <p>
                {lang === 'tr'
                  ? '• Arapça ses çıkmıyorsa: Ayarlar → Metin Okuma → Google Ses Hizmetleri → Arapça ses verilerini yükleyin.'
                  : '• If Arabic voice is silent: Settings → Text-to-Speech → Google Speech Services → download Arabic voice.'}
              </p>
            </div>
          )}

          {showTestTools && (
            <button
              type="button"
              onClick={runDemoStep}
              className="refik-card refik-fade-slide w-full py-2 text-xs font-semibold text-[var(--text-secondary)]"
            >
              {lang === 'tr' ? 'Evde GPS Simülasyonu (+60°)' : 'Home GPS Simulation (+60°)'}
            </button>
          )}
        </div>

        {/* Vertical 7-Bead Tavaf Tasbih */}
        <TawafTasbih
          completedLaps={engine.completedLaps}
          onPullBead={() =>
            guardSpecialState(() => setEngine((prev) => incrementManualLap(prev)))
          }
          lang={lang}
        />
      </div>

      {/* Rukn al-Yamani Dua Alert */}
      {showRuknToast && (
        <div className="refik-navy-card refik-fade-slide border border-[var(--accent-gold)] p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[var(--accent-gold)]">
              {lang === 'tr' ? 'Rükn-i Yemânî — Hacerülesved Arası' : 'Between Rukn al-Yamani & Hajar al-Aswad'}
            </span>
            <button
              type="button"
              onClick={() => setShowRuknToast(false)}
              className="text-xs opacity-70"
            >
              ✕
            </button>
          </div>
          <p className="arabic-text mt-1 text-lg">
            رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ
          </p>
          <p className="mt-1 text-xs italic opacity-90">
            {lang === 'tr'
              ? 'Rabbenâ âtinâ fid-dünyâ haseneten ve fil-âhireti haseneten ve kınâ azâben-nâr.'
              : 'Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina adhaban-nar.'}
          </p>
          <p className="mt-1 text-xs opacity-90">
            {lang === 'tr'
              ? 'Rabbimiz! Bize dünyada da iyilik ver, ahirette de iyilik ver ve bizi ateş azabından koru.'
              : 'Our Lord, grant us good in this world and good in the Hereafter, and protect us from the Fire.'}
          </p>
        </div>
      )}

      {/* 2D/3D Kaaba or Mas'a View */}
      {showMap && (
        <KaabaView2D3D
          mode={mode}
          lapProgressPct={engine.lapProgressPct}
          sayDirection={engine.sayDirection}
          lang={lang}
          currentLap={Math.min(engine.targetLaps, engine.completedLaps + 1)}
          targetLaps={engine.targetLaps}
        />
      )}

      {/* Current Shavt Dua + Personal Custom Dua */}
      <section className="refik-card space-y-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-[var(--accent-gold-text)]">
            {currentShavtIndex + 1}. {lang === 'tr' ? 'Şavt Duası' : 'Circuit Dua'}
          </h3>
          <button
            type="button"
            onClick={() => {
              setDuaDraft(personalDuas[currentShavtIndex + 1] ?? '');
              setEditingDua(!editingDua);
            }}
            className="flex items-center gap-1 rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-semibold"
          >
            <Edit3 className="h-3.5 w-3.5 text-[var(--accent-gold-text)]" />
            <span>{lang === 'tr' ? 'Kendi Duanı Ekle' : 'Add My Dua'}</span>
          </button>
        </div>

        <p className="arabic-text w-full rounded-xl bg-[var(--bg-navy)] p-3.5 text-xl text-[#F7F3EA]">
          {activeDua.arabic}
        </p>
        <p className="text-xs italic">{lang === 'tr' ? activeDua.tr : activeDua.en}</p>
        <p className="text-xs text-[var(--text-secondary)]">
          {lang === 'tr' ? activeDua.meaningTr : activeDua.meaningEn}
        </p>
        <AudioBar
          label={t('listenArabic')}
          text={activeDua.arabic}
          speechLang="ar-SA"
          embeddedAudioId={activeDua.audioId}
        />

        {personalDuas[currentShavtIndex + 1] && !editingDua && (
          <div className="rounded-xl border border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] p-2.5 text-xs">
            <p className="font-bold">{lang === 'tr' ? 'Kişisel Şavt Duanız:' : 'Your Personal Dua:'}</p>
            <p className="mt-1">{personalDuas[currentShavtIndex + 1]}</p>
          </div>
        )}

        {editingDua && (
          <div className="space-y-2">
            <textarea
              rows={2}
              value={duaDraft}
              onChange={(e) => setDuaDraft(e.target.value)}
              placeholder={
                lang === 'tr'
                  ? 'Bu şavtta okumak istediğiniz özel duanızı yazın...'
                  : 'Write your personal supplication for this lap...'
              }
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-2 text-xs outline-none"
            />
            <button type="button" onClick={handleSavePersonalDua} className="refik-gold-btn px-3 py-1.5 text-xs">
              {t('save')}
            </button>
          </div>
        )}
      </section>

      {/* Lap Timing Table */}
      {engine.lapDurations.length > 0 && (
        <section className="refik-card p-3.5">
          <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Şavt Süre Tablosu' : 'Lap Timing Details'}
          </h3>
          <div className="space-y-1 text-xs">
            {engine.lapDurations.map((sec, idx) => (
              <div key={idx} className="flex justify-between rounded-lg bg-[var(--bg-elevated)] px-3 py-1.5">
                <span className="font-bold">{idx + 1}. {lang === 'tr' ? 'Şavt' : 'Lap'}</span>
                <span className="font-mono">
                  {Math.floor(sec / 60)} dk {sec % 60} sn
                </span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4-Item "Must Do" Checklist Box */}
      <section className="refik-card p-3.5">
        <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-[var(--success)]">
          {lang === 'tr' ? 'Mutlaka Yapılmalı' : 'Essential Rules'}
        </h3>
        <div className="grid grid-cols-2 gap-1.5 text-xs">
          {(mode === 'say'
            ? [
                lang === 'tr' ? 'Safâ’dan başlayıp Merve’de bitirin' : 'Start at Safa, end at Marwa',
                lang === 'tr' ? '7 şavtı eksiksiz tamamlayın' : 'Complete all 7 traversals',
                lang === 'tr' ? 'Yeşil ışıklarda erkekler hızlanır' : 'Men briskly walk at green lights',
                lang === 'tr' ? 'Geçerli bir tavaftan sonra yapın' : 'Perform after valid Tawaf',
              ]
            : [
                lang === 'tr' ? '7 şavtı tamamlayın' : 'Complete 7 circuits',
                lang === 'tr' ? 'Kâbe solunuzda kalsın' : 'Keep Kaaba on your left',
                lang === 'tr' ? 'Hacerülesved hizasından başlayın' : 'Start at Hajar al-Aswad',
                lang === 'tr' ? 'Abdestli olun' : 'Maintain wudu',
              ]
          ).map((rule) => (
            <div key={rule} className="flex items-start gap-1.5">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--success)]" />
              <span>{rule}</span>
            </div>
          ))}
        </div>
        {settings.gender === 'male' && mode === 'umrah_tawaf' && (
          <p className="mt-2 text-[11px] text-[var(--accent-gold)]">
            {lang === 'tr'
              ? `Bu şavtta dikkat (${settings.madhhab.toUpperCase()}): Sağ omuz açık (Iztıba) · İlk 3 şavtta Remel.`
              : 'Reminder: Right shoulder uncovered (Idtiba) · Ramal in first 3 laps.'}
          </p>
        )}
      </section>

      {completedSession && (
        <CompletionModal
          session={completedSession}
          onClose={() => setCompletedSession(null)}
          lang={lang}
        />
      )}
    </div>
  );
}
