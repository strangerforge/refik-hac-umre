import React, { useMemo, useState } from 'react';
import {
  Search,
  RotateCcw,
  Navigation,
  Camera,
  Share2,
  Calendar,
  Clock,
  Thermometer,
  Banknote,
  MoonStar,
  ArrowRight,
  RefreshCw,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { getDailyAyahHadith, getDailyDua } from '../../data/dailyContent';
import { getHijriDateString } from '../../services/weatherFx';
import { searchAllContent } from '../../services/search';
import { shareDailyCardTextOrImage } from '../../services/shareCard';

export interface NextPrayerBrief {
  name: string;
  timeStr: string;
  remainingLabel: string;
}

function getTimeGreeting(lang: 'tr' | 'en'): string {
  const h = new Date().getHours();
  if (lang === 'en') {
    if (h < 11) return 'Blessed Morning';
    if (h < 17) return 'Peaceful Day';
    if (h < 21) return 'Blessed Evening';
    return 'Peaceful Night';
  }
  if (h < 11) return 'Hayırlı Sabahlar';
  if (h < 17) return 'Hayırlı Günler';
  if (h < 21) return 'Hayırlı Akşamlar';
  return 'Hayırlı Geceler';
}

export function HomeScreen({ nextPrayer }: { nextPrayer?: NextPrayerBrief }) {
  const {
    settings,
    navigate,
    lastProgress,
    completedSteps,
    clearStepsByPrefix,
    liveMetrics: metrics,
    metricsLoading: refreshing,
    refreshMetrics,
  } = useApp();
  const { lang, t } = useTranslation();
  const [query, setQuery] = useState('');
  const [dailyTab, setDailyTab] = useState<'dua' | 'quote'>('dua');
  const [confirmUmrahReset, setConfirmUmrahReset] = useState(false);

  const umrahStages = useMemo(
    () => [
      { id: 'prep', tr: 'Hazırlık', en: 'Prep', done: Boolean(completedSteps['umre-1']) },
      { id: 'ihram', tr: 'İhram', en: 'Ihram', done: Boolean(completedSteps['umre-2']) },
      { id: 'tawaf', tr: 'Tavaf', en: 'Tawaf', done: Boolean(completedSteps['umre-3'] || completedSteps['umre-4']) },
      { id: 'namaz', tr: 'Namaz', en: 'Prayer', done: Boolean(completedSteps['umre-5']) },
      { id: 'say', tr: 'Sa’y', en: 'Sa’y', done: Boolean(completedSteps['umre-6'] || completedSteps['umre-7']) },
      { id: 'shave', tr: 'Tıraş', en: 'Trim', done: Boolean(completedSteps['umre-8']) },
    ],
    [completedSteps]
  );
  const completedUmrahStageCount = umrahStages.filter((s) => s.done).length;

  const dailyDua = useMemo(() => getDailyDua(), []);
  const dailyQuote = useMemo(() => getDailyAyahHadith(), []);
  const hijriDate = useMemo(() => getHijriDateString(lang), [lang]);
  const searchResults = useMemo(() => searchAllContent(query, lang), [query, lang]);
  const greeting = useMemo(() => getTimeGreeting(lang), [lang]);

  const tripCountdownDays = useMemo(() => {
    if (!settings.trip.startDate) return null;
    const target = new Date(settings.trip.startDate);
    if (Number.isNaN(target.getTime())) return null;
    return Math.ceil((target.getTime() - Date.now()) / 86_400_000);
  }, [settings.trip.startDate]);

  const hasTripData = Boolean(
    settings.trip.startDate ||
      settings.trip.flightNo ||
      settings.trip.hotelName ||
      settings.trip.agencyName
  );

  const activeSarRate = settings.manualSarRate > 0 ? settings.manualSarRate : metrics.sarToTry;

  const handleRefreshMetrics = async () => {
    await refreshMetrics();
  };

  return (
    <div className="space-y-4">
      {/* Greeting & Hijri Date Badge */}
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[var(--text-secondary)]">
            {greeting} · {t('greeting')}
          </p>
          <h2 className="font-serif-title text-lg font-bold leading-snug">{t('appName')}</h2>
        </div>
        <span
          title={hijriDate}
          className="max-w-[45%] shrink-0 truncate whitespace-nowrap rounded-full bg-[var(--accent-gold-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--accent-gold-text)]"
        >
          {hijriDate}
        </span>
      </div>

      {/* Serene Kaaba Twilight Hero & 4-Metric Strip */}
      <section className="refik-navy-card overflow-hidden p-0">
        <div className="relative h-24 w-full overflow-hidden">
          <img
            src="/images/kaaba-haram.jpg"
            alt={lang === 'tr' ? 'Kâbe-i Muazzama' : 'The Holy Kaaba'}
            className="h-full w-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D3A] via-[#0F1D3A]/65 to-[#0F1D3A]/20" />
          <div className="absolute inset-x-3.5 bottom-2 flex items-center justify-between gap-2">
            <span className="truncate text-xs font-medium text-[#F7F3EA]/90">
              {metrics.isOffline
                ? t('offlineCachedNote')
                : `${lang === 'tr' ? 'Canlı güncelleme' : 'Live'}: ${metrics.updatedAt}`}
            </span>
            <button
              type="button"
              onClick={handleRefreshMetrics}
              className="flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-xs font-semibold text-[var(--accent-gold)] backdrop-blur-sm transition-colors active:bg-white/25"
            >
              <RefreshCw className={`h-3 w-3 ${refreshing ? 'animate-spin' : ''}`} />
              <span>{lang === 'tr' ? 'Yenile' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 p-3.5 pt-2.5">
          <button
            type="button"
            onClick={() => navigate('prayer_times')}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 p-2.5 text-left transition-colors active:bg-white/15"
          >
            <Clock className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
            <div className="min-w-0">
              <p className="truncate text-xs opacity-75">
                {lang === 'tr' ? 'Kâbe Saati' : 'Kaaba Time'}
              </p>
              <p className="truncate text-sm font-bold tabular-nums">
                {nextPrayer
                  ? `${nextPrayer.name} · ${nextPrayer.timeStr}`
                  : lang === 'tr'
                  ? 'Mekke Vakitleri'
                  : 'Mecca Times'}
              </p>
              {nextPrayer && (
                <p className="truncate text-xs font-semibold text-[var(--accent-gold)]">
                  {nextPrayer.remainingLabel}
                </p>
              )}
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('calm_hours')}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 p-2.5 text-left transition-colors active:bg-white/15"
          >
            <Thermometer className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
            <div className="min-w-0">
              <p className="truncate text-xs opacity-75">
                {lang === 'tr' ? 'Mekke / Medine' : 'Mecca / Medina'}
              </p>
              <p className="text-sm font-bold tabular-nums">
                {metrics.meccaTempC}°C / {metrics.medinaTempC}°C
              </p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate('budget')}
            className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/10 p-2.5 text-left transition-colors active:bg-white/15"
          >
            <Banknote className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
            <div className="min-w-0">
              <p className="truncate text-xs opacity-75">1 SAR (Riyal)</p>
              <p className="text-sm font-bold tabular-nums">{activeSarRate.toFixed(2)} TL</p>
            </div>
          </button>

          <div className="flex items-center gap-2 rounded-xl border border-white/5 bg-white/[0.06] p-2.5">
            <MoonStar className="h-5 w-5 shrink-0 text-[var(--accent-gold)]" />
            <div className="min-w-0">
              <p className="text-xs opacity-75">{lang === 'tr' ? 'Hicrî Tarih' : 'Hijri Date'}</p>
              <p className="text-xs font-bold leading-snug">{hijriDate}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Single Global Search Bar */}
      <section className="relative">
        <div className="refik-card flex items-center gap-2 px-3.5 py-2.5">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-gold-text)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full bg-transparent text-sm outline-none placeholder:text-[var(--text-secondary)]"
          />
        </div>
        {query.trim().length > 0 && (
          <div className="refik-card refik-fade-slide mt-1.5 max-h-72 overflow-y-auto p-2 shadow-lg">
            {searchResults.length === 0 ? (
              <p className="p-2 text-xs text-[var(--text-secondary)]">{t('noResults')}</p>
            ) : (
              <ul className="divide-y divide-[var(--border-subtle)]">
                {searchResults.map((res) => (
                  <li key={res.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setQuery('');
                        navigate(res.route, res.params);
                      }}
                      className="flex w-full items-center justify-between gap-2 px-2 py-2.5 text-left hover:bg-[var(--bg-elevated)]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{res.title}</p>
                        <p className="truncate text-xs text-[var(--text-secondary)]">
                          {res.subtitle}
                        </p>
                      </div>
                      <span className="shrink-0 rounded-full bg-[var(--accent-gold-soft)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent-gold-text)]">
                        {res.category}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </section>

      {/* Continue Where You Left Off + 6-Stage Horizontal Umrah Progress */}
      <section className="refik-card space-y-2.5 p-3.5">
        <button
          type="button"
          onClick={() =>
            lastProgress
              ? navigate('guide_detail', {
                  flowId: lastProgress.flowId,
                  stepId: lastProgress.stepId,
                })
              : navigate('guides')
          }
          className="flex w-full items-center justify-between gap-3 text-left transition-transform active:scale-[0.99]"
        >
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-navy)] text-[var(--accent-gold)]">
              <BookOpen className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-xs font-bold text-[var(--accent-gold-text)]">{t('resumeTitle')}</p>
                <span className="rounded-full bg-[var(--accent-gold-soft)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-gold-text)]">
                  {completedUmrahStageCount} / 6 {lang === 'tr' ? 'aşama' : 'stages'}
                </span>
              </div>
              <p className="truncate text-sm font-bold">
                {lastProgress
                  ? lastProgress.stepTitle
                  : lang === 'tr'
                  ? 'Umre Yolculuğuna Başla (6 Aşama)'
                  : 'Start Umrah Journey (6 Stages)'}
              </p>
            </div>
          </div>
          <ArrowRight className="h-5 w-5 shrink-0 text-[var(--accent-gold-text)]" />
        </button>

        {/* 6-Stage Horizontal Progress Bar */}
        <div className="grid grid-cols-6 gap-1">
          {umrahStages.map((st) => (
            <div key={st.id} className="space-y-1 text-center">
              <div
                className={`h-2 rounded-full transition-colors ${
                  st.done ? 'bg-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
                }`}
              />
              <span
                className={`block truncate text-[10px] font-semibold ${
                  st.done ? 'text-[var(--accent-gold-text)]' : 'text-[var(--text-secondary)]'
                }`}
              >
                {st[lang]}
              </span>
            </div>
          ))}
        </div>

        {completedUmrahStageCount > 0 && (
          <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-[11px]">
            {!confirmUmrahReset ? (
              <>
                <span className="text-[var(--text-secondary)]">
                  {lang === 'tr'
                    ? `${completedUmrahStageCount} / 6 aşama tamamlandı`
                    : `${completedUmrahStageCount} / 6 stages completed`}
                </span>
                <button
                  type="button"
                  onClick={() => setConfirmUmrahReset(true)}
                  className="font-bold text-[var(--text-secondary)] underline"
                >
                  {lang === 'tr' ? 'Baştan başla' : 'Start over'}
                </button>
              </>
            ) : (
              <div className="flex w-full items-center justify-between gap-2">
                <span className="font-semibold text-[var(--danger)]">
                  {lang === 'tr' ? 'Umre aşamaları sıfırlansın mı?' : 'Reset Umrah progress?'}
                </span>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setConfirmUmrahReset(false)}
                    className="rounded-lg bg-[var(--bg-elevated)] px-2 py-1 font-bold"
                  >
                    {t('cancel')}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      clearStepsByPrefix('umre-');
                      setConfirmUmrahReset(false);
                    }}
                    className="rounded-lg bg-[var(--danger)] px-2 py-1 font-bold text-white"
                  >
                    {lang === 'tr' ? 'Sıfırla' : 'Reset'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Primary Quick Actions — Equal Height, Crisp Single Line */}
      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => navigate('tawaf', { mode: 'umrah_tawaf' })}
          className="refik-gold-btn flex min-h-[48px] items-center justify-center gap-2 px-3 py-3 text-sm shadow-sm"
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span className="whitespace-nowrap">{t('startTawaf')}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('tawaf', { mode: 'nafile_tawaf' })}
          className="refik-navy-btn flex min-h-[48px] items-center justify-center gap-2 px-3 py-3 text-sm shadow-sm"
        >
          <RotateCcw className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
          <span className="whitespace-nowrap">
            {lang === 'tr' ? 'Nafile Tavaf' : 'Nafl Tawaf'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('hotel_finder')}
          className="refik-card flex min-h-[56px] items-center gap-2.5 p-3 text-left transition-transform active:scale-[0.98]"
        >
          <Navigation className="h-5 w-5 shrink-0 text-[var(--accent-gold-text)]" />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold">{t('takeMeHotel')}</p>
            <p className="truncate text-xs text-[var(--text-secondary)]">
              {settings.hotelPin
                ? settings.hotelPin.label
                : lang === 'tr'
                ? 'Otel konumu kaydet'
                : 'Save hotel pin'}
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => navigate('spot_recorder')}
          className="refik-card flex min-h-[56px] items-center gap-2.5 p-3 text-left transition-transform active:scale-[0.98]"
        >
          <Camera className="h-5 w-5 shrink-0 text-[var(--accent-gold-text)]" />
          <div className="min-w-0">
            <p className="truncate text-xs font-bold">{t('saveSpot')}</p>
            <p className="truncate text-xs text-[var(--text-secondary)]">
              {lang === 'tr' ? 'Fotoğraf & konum' : 'Photo & GPS'}
            </p>
          </div>
        </button>
      </div>

      {/* Trip Card (2A: Sleek 1-row invite when empty; expands when populated) */}
      <button
        type="button"
        onClick={() => navigate('planner')}
        className="refik-card w-full p-3.5 text-left transition-transform active:scale-[0.99]"
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <Calendar className="h-4 w-4 shrink-0 text-[var(--accent-gold-text)]" />
            <div className="min-w-0">
              <h3 className="text-sm font-bold">{t('tripCard')}</h3>
              {!hasTripData && (
                <p className="truncate text-xs text-[var(--text-secondary)]">
                  {lang === 'tr'
                    ? 'Uçuş, otel, acente ve Ravza randevunu ekle'
                    : 'Add flight, hotel, agency & Rawdah slot'}
                </p>
              )}
            </div>
          </div>
          {tripCountdownDays !== null ? (
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[var(--bg-navy)] px-2.5 py-0.5 text-xs font-bold text-[var(--accent-gold)]">
              {tripCountdownDays > 0
                ? lang === 'tr'
                  ? `${tripCountdownDays} gün kaldı`
                  : `${tripCountdownDays} days left`
                : lang === 'tr'
                ? 'Yolculuk başladı'
                : 'In progress'}
            </span>
          ) : (
            <span className="shrink-0 text-xs font-bold text-[var(--accent-gold-text)]">
              {lang === 'tr' ? 'Planla →' : 'Plan →'}
            </span>
          )}
        </div>

        {hasTripData && (
          <div className="mt-2.5 grid grid-cols-3 gap-2 text-xs">
            <div className="rounded-lg bg-[var(--bg-elevated)] p-2">
              <p className="text-xs text-[var(--text-secondary)]">
                {lang === 'tr' ? 'Uçuş' : 'Flight'}
              </p>
              <p className="truncate font-semibold">{settings.trip.flightNo || '—'}</p>
            </div>
            <div className="rounded-lg bg-[var(--bg-elevated)] p-2">
              <p className="text-xs text-[var(--text-secondary)]">
                {lang === 'tr' ? 'Otel / Oda' : 'Hotel / Room'}
              </p>
              <p className="truncate font-semibold">
                {settings.trip.hotelName
                  ? `${settings.trip.hotelName}${settings.trip.hotelRoom ? ` #${settings.trip.hotelRoom}` : ''}`
                  : '—'}
              </p>
            </div>
            <div className="rounded-lg bg-[var(--bg-elevated)] p-2">
              <p className="text-xs text-[var(--text-secondary)]">
                {lang === 'tr' ? 'Acente' : 'Agency'}
              </p>
              <p className="truncate font-semibold">{settings.trip.agencyName || '—'}</p>
            </div>
          </div>
        )}
      </button>

      {/* Combined Daily Spiritual Card (2A: Tabbed Günün Duası | Ayet & Hadis) */}
      <section className="refik-navy-card space-y-3 p-4">
        <div className="flex items-center justify-between gap-2">
          <div className="inline-flex rounded-full bg-white/10 p-0.5 text-xs font-bold">
            <button
              type="button"
              onClick={() => setDailyTab('dua')}
              className={`flex items-center gap-1 whitespace-nowrap rounded-full px-3 py-1 transition-colors ${
                dailyTab === 'dua'
                  ? 'bg-[var(--accent-gold)] text-[#0F1D3A]'
                  : 'text-white/80'
              }`}
            >
              <Sparkles className="h-3 w-3 shrink-0" />
              <span>{t('dailyDua')}</span>
            </button>
            <button
              type="button"
              onClick={() => setDailyTab('quote')}
              className={`whitespace-nowrap rounded-full px-3 py-1 transition-colors ${
                dailyTab === 'quote'
                  ? 'bg-[var(--accent-gold)] text-[#0F1D3A]'
                  : 'text-white/80'
              }`}
            >
              {lang === 'tr' ? 'Ayet & Hadis' : 'Ayah & Hadith'}
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              dailyTab === 'dua'
                ? shareDailyCardTextOrImage({
                    badge: lang === 'tr' ? dailyDua.titleTr : dailyDua.titleEn,
                    arabic: dailyDua.arabic,
                    text: lang === 'tr' ? dailyDua.trMeaning : dailyDua.enMeaning,
                    source: dailyDua.source,
                  })
                : shareDailyCardTextOrImage({
                    badge: t('dailyAyahHadith'),
                    arabic: dailyQuote.arabic,
                    text: lang === 'tr' ? dailyQuote.textTr : dailyQuote.textEn,
                    source: dailyQuote.source,
                  })
            }
            className="flex shrink-0 items-center gap-1 rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold text-[var(--accent-gold)]"
          >
            <Share2 className="h-3 w-3" />
            <span>{t('shareCard')}</span>
          </button>
        </div>

        {dailyTab === 'dua' ? (
          <div>
            <h3 className="font-serif-title text-base font-bold text-[#F7F3EA]">
              {lang === 'tr' ? dailyDua.titleTr : dailyDua.titleEn}
            </h3>
            <p className="arabic-text mt-2 text-xl text-[#F7F3EA]">{dailyDua.arabic}</p>
            <p className="mt-2 text-xs italic text-[#F7F3EA]/85">
              {lang === 'tr' ? dailyDua.trPronunciation : dailyDua.enPronunciation}
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#F7F3EA]/95">
              {lang === 'tr' ? dailyDua.trMeaning : dailyDua.enMeaning}
            </p>
            <p className="mt-2.5 text-xs text-[var(--accent-gold)]">
              {t('source')}: {dailyDua.source}
            </p>
          </div>
        ) : (
          <div>
            <p className="arabic-text text-xl text-[#F7F3EA]">{dailyQuote.arabic}</p>
            <p className="mt-2 text-sm font-medium leading-relaxed text-[#F7F3EA]">
              “{lang === 'tr' ? dailyQuote.textTr : dailyQuote.textEn}”
            </p>
            <p className="mt-2.5 text-xs text-[var(--accent-gold)]">
              {t('source')}: {dailyQuote.source}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
