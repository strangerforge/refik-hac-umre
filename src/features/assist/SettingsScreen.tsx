import React, { useEffect, useState } from 'react';
import {
  Trash2,
  ShieldCheck,
  RefreshCw,
  DownloadCloud,
  RotateCcw,
  Info,
  ExternalLink,
  PlusSquare,
  Volume2,
  BatteryCharging,
  Eye,
  EyeOff,
  X,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { Capacitor } from '@capacitor/core';
import { APK_DOWNLOAD_URL, APP_BUNDLE_VERSION } from '../../version';
import { isStandalonePwa, triggerPwaInstall } from '../../services/pwaInstall';
import {
  applyOtaUpdateNow,
  checkAndDownloadOtaUpdate,
  getOtaInfo,
  openOtaApkUrl,
  resetOtaToBuiltin,
  type OtaCheckResult,
  type OtaInfo,
} from '../../services/otaUpdater';
import type { ArabicFont, FontSize, Madhhab } from '../../types/app';

export function SettingsScreen() {
  const { settings, updateSettings, resetAllAppData, sessions } = useApp();
  const { lang, t } = useTranslation();
  const [confirmClear, setConfirmClear] = useState(false);
  const [otaInfo, setOtaInfo] = useState<OtaInfo | null>(null);
  const [otaChecking, setOtaChecking] = useState(false);
  const [otaResult, setOtaResult] = useState<OtaCheckResult | null>(null);
  const [pwaHint, setPwaHint] = useState<string | null>(null);
  const [showGeminiKey, setShowGeminiKey] = useState(false);
  const [showOpenAiKey, setShowOpenAiKey] = useState(false);
  const [keyStatusMsg, setKeyStatusMsg] = useState('');

  const completedTawafs = sessions.filter((s) => s.tawafLaps >= 7).length;
  const completedSays = sessions.filter((s) => s.sayLaps >= 7).length;
  const completedUmrahs = sessions.filter(
    (s) => s.mode === 'full_umrah' || (s.mode === 'umrah_tawaf' && s.tawafLaps >= 7)
  ).length;
  const displayNickname = settings.nickname?.trim() || (lang === 'tr' ? 'Umre Yolcusu' : 'Pilgrim');
  const avatarInitial = displayNickname.charAt(0).toLocaleUpperCase('tr-TR');

  useEffect(() => {
    void getOtaInfo().then(setOtaInfo);
  }, []);

  const handleCheckOta = async () => {
    setOtaChecking(true);
    const res = await checkAndDownloadOtaUpdate();
    setOtaResult(res);
    setOtaChecking(false);
    void getOtaInfo().then(setOtaInfo);
  };

  return (
    <div className="space-y-4">
      {/* Personal Worship Summary & Nickname Card */}
      <section className="refik-navy-card space-y-3 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent-gold)] text-lg font-extrabold text-[#0F1D3A]">
            {avatarInitial}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-semibold text-[var(--accent-gold)]">
              {lang === 'tr' ? 'Kişisel İbadet Özeti' : 'Personal Worship Summary'}
            </p>
            <input
              type="text"
              aria-label={lang === 'tr' ? 'Takma Adınız' : 'Your Nickname'}
              value={settings.nickname ?? ''}
              onChange={(e) => updateSettings({ nickname: e.target.value })}
              placeholder={lang === 'tr' ? 'Takma adınızı yazın (isteğe bağlı)' : 'Enter nickname (optional)'}
              className="mt-1 w-full rounded-lg bg-white/10 px-2.5 py-1 text-xs font-bold text-white placeholder:text-white/60 outline-none"
            />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl bg-white/10 p-2">
            <p className="text-lg font-extrabold text-[var(--accent-gold)] tabular-nums">{completedUmrahs}</p>
            <p className="text-[10px] opacity-85">{lang === 'tr' ? 'Umre' : 'Umrahs'}</p>
          </div>
          <div className="rounded-xl bg-white/10 p-2">
            <p className="text-lg font-extrabold text-[var(--accent-gold)] tabular-nums">{completedTawafs}</p>
            <p className="text-[10px] opacity-85">{lang === 'tr' ? 'Tavaf' : 'Tawafs'}</p>
          </div>
          <div className="rounded-xl bg-white/10 p-2">
            <p className="text-lg font-extrabold text-[var(--accent-gold)] tabular-nums">{completedSays}</p>
            <p className="text-[10px] opacity-85">{lang === 'tr' ? 'Sa’y' : 'Sa’y'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-white/10 pt-2 text-[11px] opacity-85">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
          <span>{t('freeNotice')}</span>
        </div>
      </section>

      {/* Language */}
      <section className="refik-card space-y-2 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {t('languageLabel')}
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => updateSettings({ language: 'tr' })}
            className={`rounded-xl py-2.5 ${
              settings.language === 'tr' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
            }`}
          >
            Türkçe (Ana Dil)
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ language: 'en' })}
            className={`rounded-xl py-2.5 ${
              settings.language === 'en' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
            }`}
          >
            English (Optional)
          </button>
        </div>
      </section>

      {/* Theme */}
      <section className="refik-card space-y-2 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {t('themeLabel')}
        </h3>
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => updateSettings({ theme: 'light' })}
            className={`rounded-xl py-2.5 ${
              settings.theme === 'light' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
            }`}
          >
            {t('lightTheme')}
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ theme: 'dark' })}
            className={`rounded-xl py-2.5 ${
              settings.theme === 'dark' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
            }`}
          >
            {t('darkTheme')}
          </button>
        </div>
      </section>

      {/* Madhhab & Gender */}
      <section className="refik-card space-y-3 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {t('madhhabLabel')} & {t('genderLabel')}
        </h3>
        <div className="grid grid-cols-4 gap-1.5 text-xs font-bold">
          {(['hanefi', 'safii', 'maliki', 'hanbeli'] as Madhhab[]).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => updateSettings({ madhhab: m })}
              className={`rounded-xl py-2 capitalize ${
                settings.madhhab === m ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          <button
            type="button"
            onClick={() => updateSettings({ gender: 'male', femaleSpecialMode: false })}
            className={`rounded-xl py-2 ${
              settings.gender === 'male' ? 'bg-[var(--accent-gold)] text-[#0F1D3A]' : 'bg-[var(--bg-elevated)]'
            }`}
          >
            {t('male')}
          </button>
          <button
            type="button"
            onClick={() => updateSettings({ gender: 'female' })}
            className={`rounded-xl py-2 ${
              settings.gender === 'female' ? 'bg-[var(--accent-gold)] text-[#0F1D3A]' : 'bg-[var(--bg-elevated)]'
            }`}
          >
            {t('female')}
          </button>
        </div>
      </section>

      {/* Typography & Arabic Font */}
      <section className="refik-card space-y-3 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {t('fontSizeLabel')} & {t('arabicFontLabel')}
        </h3>
        <div className="grid grid-cols-4 gap-1.5 text-xs font-bold">
          {([
            { id: 'sm', tr: 'Küçük', en: 'Small' },
            { id: 'md', tr: 'Normal', en: 'Normal' },
            { id: 'lg', tr: 'Büyük', en: 'Large' },
            { id: 'xl', tr: 'Çok Büyük', en: 'X-Large' },
          ] as Array<{ id: FontSize; tr: string; en: string }>).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => updateSettings({ fontSize: f.id })}
              className={`rounded-xl py-2 ${
                settings.fontSize === f.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {f[lang]}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs font-bold">
          {([
            { id: 'mushaf', label: t('mushafFont') },
            { id: 'indopak', label: t('indopakFont') },
          ] as Array<{ id: ArabicFont; label: string }>).map((af) => (
            <button
              key={af.id}
              type="button"
              onClick={() => updateSettings({ arabicFont: af.id })}
              className={`rounded-xl py-2 ${
                settings.arabicFont === af.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {af.label}
            </button>
          ))}
        </div>
      </section>

      {/* Optional Free Google Gemini & BYOK AI Key */}
      <section className="refik-card space-y-2.5 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {lang === 'tr' ? 'İsteğe Bağlı Yapay Zekâ Anahtarı (Ücretsiz Gemini / BYOK)' : 'Optional AI Key (Free Gemini / BYOK)'}
        </h3>
        <p className="text-[11px] text-[var(--text-secondary)]">
          {lang === 'tr'
            ? 'Boş bırakabilirsiniz — uygulama zaten %100 çevrimdışı çalışır. İsterseniz Google AI Studio’dan ücretsiz Gemini API anahtarı alıp yalnızca bu telefona kaydedebilirsiniz (sunucuya gönderilmez).'
            : 'Leave blank for 100% offline assistant; optionally store a free Google Gemini or personal API key locally on this device.'}
        </p>

        <div className="grid grid-cols-3 gap-1.5 text-[11px] font-bold">
          {([
            { id: 'auto', tr: 'Otomatik', en: 'Auto' },
            { id: 'gemini', tr: 'Gemini (Ücretsiz)', en: 'Gemini (Free)' },
            { id: 'openai', tr: 'OpenAI / Özel', en: 'OpenAI / Custom' },
          ] as const).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => updateSettings({ aiProvider: p.id })}
              className={`rounded-xl py-2 ${
                (settings.aiProvider ?? 'auto') === p.id
                  ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]'
                  : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {p[lang]}
            </button>
          ))}
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-[11px]">
            <label htmlFor="gemini-key-input" className="font-bold">
              {lang === 'tr' ? 'Google Gemini API Anahtarı (gemini-2.5-flash)' : 'Google Gemini API Key (gemini-2.5-flash)'}
            </label>
            <a
              href="https://aistudio.google.com/apikey"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 font-semibold text-[var(--accent-gold-text)] underline"
            >
              <span>{lang === 'tr' ? 'Ücretsiz Al' : 'Get Free'}</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
          <div className="relative flex items-center">
            <input
              id="gemini-key-input"
              type={showGeminiKey ? 'text' : 'password'}
              value={settings.geminiApiKey ?? ''}
              onChange={(e) => {
                updateSettings({ geminiApiKey: e.target.value });
                setKeyStatusMsg(
                  e.target.value.trim()
                    ? lang === 'tr'
                      ? 'Gemini anahtarı cihazınıza kaydedildi.'
                      : 'Gemini key saved locally.'
                    : ''
                );
              }}
              placeholder="AIza..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] py-2 pl-3 pr-16 text-xs outline-none"
            />
            <div className="absolute right-2 flex items-center gap-1">
              <button
                type="button"
                aria-label={showGeminiKey ? (lang === 'tr' ? 'Anahtarı gizle' : 'Hide key') : (lang === 'tr' ? 'Anahtarı göster' : 'Show key')}
                onClick={() => setShowGeminiKey((v) => !v)}
                className="rounded-lg p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
              >
                {showGeminiKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
              {settings.geminiApiKey && (
                <button
                  type="button"
                  aria-label={lang === 'tr' ? 'Gemini anahtarını temizle' : 'Clear Gemini key'}
                  onClick={() => {
                    updateSettings({ geminiApiKey: '' });
                    setKeyStatusMsg(lang === 'tr' ? 'Gemini anahtarı temizlendi.' : 'Gemini key cleared.');
                  }}
                  className="rounded-lg p-1 text-[var(--danger)] hover:bg-[var(--bg-elevated)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="byok-key-input" className="text-[11px] font-bold">
            {lang === 'tr' ? 'OpenAI / Özel API Anahtarı (İsteğe bağlı)' : 'OpenAI / Custom API Key (Optional)'}
          </label>
          <div className="relative flex items-center">
            <input
              id="byok-key-input"
              type={showOpenAiKey ? 'text' : 'password'}
              value={settings.byokApiKey}
              onChange={(e) => {
                updateSettings({ byokApiKey: e.target.value });
                setKeyStatusMsg(
                  e.target.value.trim()
                    ? lang === 'tr'
                      ? 'OpenAI / özel anahtar cihazınıza kaydedildi.'
                      : 'OpenAI / custom key saved locally.'
                    : ''
                );
              }}
              placeholder="sk-..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] py-2 pl-3 pr-16 text-xs outline-none"
            />
            <div className="absolute right-2 flex items-center gap-1">
              <button
                type="button"
                aria-label={showOpenAiKey ? (lang === 'tr' ? 'OpenAI anahtarını gizle' : 'Hide OpenAI key') : (lang === 'tr' ? 'OpenAI anahtarını göster' : 'Show OpenAI key')}
                onClick={() => setShowOpenAiKey((v) => !v)}
                className="rounded-lg p-1 text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
              >
                {showOpenAiKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
              {settings.byokApiKey && (
                <button
                  type="button"
                  aria-label={lang === 'tr' ? 'OpenAI anahtarını temizle' : 'Clear OpenAI key'}
                  onClick={() => {
                    updateSettings({ byokApiKey: '' });
                    setKeyStatusMsg(lang === 'tr' ? 'OpenAI anahtarı temizlendi.' : 'OpenAI key cleared.');
                  }}
                  className="rounded-lg p-1 text-[var(--danger)] hover:bg-[var(--bg-elevated)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
          <input
            type="url"
            value={settings.byokEndpoint}
            onChange={(e) => updateSettings({ byokEndpoint: e.target.value })}
            placeholder={lang === 'tr' ? 'Özel uç nokta (boş = OpenAI varsayılan)' : 'Custom endpoint (blank = OpenAI default)'}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs outline-none"
          />
        </div>
        {keyStatusMsg && (
          <p role="status" className="text-[11px] font-semibold text-[var(--success)]">
            {keyStatusMsg}
          </p>
        )}
      </section>

      {/* Battery & Android TTS Voice Pack Help Tips */}
      <section className="refik-card space-y-2.5 p-4">
        <div className="flex items-center gap-2">
          <Volume2 className="h-4 w-4 text-[var(--accent-gold)]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Sesli Okuma (TTS) & Pil İpuçları' : 'Voice (TTS) & Battery Tips'}
          </h3>
        </div>
        <div className="space-y-2 text-[11px] leading-relaxed text-[var(--text-secondary)]">
          <p>
            <strong className="text-[var(--text-primary)]">
              {lang === 'tr' ? 'Arapça sesli okuma çalışmıyorsa: ' : 'If Arabic voice does not play: '}
            </strong>
            {lang === 'tr'
              ? 'Telefonunuzda Ayarlar → Genel Yönetim (veya Sistem) → Metin Okuma Çıkışı → Google Ses Hizmetleri → Ses verilerini yükle → Arapça (Arabic) paketini indirin. 13 gömülü dua sesi ise indirme gerektirmeden çalışır.'
              : 'On Android open Settings → System → Text-to-Speech → Google Speech Services → Install voice data → Arabic. The 13 bundled recitations always play offline.'}
          </p>
          <p className="flex items-start gap-1.5">
            <BatteryCharging className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" />
            <span>
              <strong className="text-[var(--text-primary)]">
                {lang === 'tr' ? 'Tavafta ekran kapanıyorsa: ' : 'If screen turns off during Tawaf: '}
              </strong>
              {lang === 'tr'
                ? 'Aşırı pil tasarrufu modu ekranı açık tutmayı engelleyebilir. Telefon Ayarları → Uygulamalar → Refik → Pil → "Kısıtlama yok" seçeneğini açabilirsiniz.'
                : 'Aggressive battery saving can override keep-awake. Set Settings → Apps → Refik → Battery → "Unrestricted".'}
            </span>
          </p>
        </div>
      </section>

      {/* OTA Automatic Updates */}
      <section className="refik-card space-y-2.5 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <DownloadCloud className="h-4 w-4 text-[var(--accent-gold)]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
              {lang === 'tr' ? 'Otomatik Güncelleme (OTA)' : 'Automatic Updates (OTA)'}
            </h3>
          </div>
          <span className="rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-bold">
            v{otaInfo?.activeOtaVersion || APP_BUNDLE_VERSION}
          </span>
        </div>
        <p className="text-[11px] text-[var(--text-secondary)]">
          {lang === 'tr'
            ? 'Uygulama açıldığında yeni güncellemeleri internet varsa arka planda otomatik indirir; eski APK’yı silmenize gerek kalmaz.'
            : 'Automatically downloads new updates in the background on launch without reinstalling the APK.'}
        </p>

        <div className="flex flex-wrap gap-2">
          {!Capacitor.isNativePlatform() && !isStandalonePwa() && (
            <button
              type="button"
              onClick={async () => {
                const res = await triggerPwaInstall();
                if (res === 'manual_ios') {
                  setPwaHint(
                    lang === 'tr'
                      ? 'Safari alt menüsünden Paylaş → "Ana Ekrana Ekle" seçeneğine dokunun.'
                      : 'Tap Share → "Add to Home Screen" in Safari.'
                  );
                } else if (res === 'manual_browser') {
                  setPwaHint(
                    lang === 'tr'
                      ? 'Tarayıcı menüsünden (⋮) "Uygulamayı yükle" seçeneğini kullanın.'
                      : 'Use your browser menu (⋮) → "Install app".'
                  );
                } else {
                  setPwaHint(null);
                }
              }}
              className="refik-gold-btn flex flex-1 items-center justify-center gap-1.5 px-3 py-2 text-xs"
            >
              <PlusSquare className="h-3.5 w-3.5" />
              <span>{lang === 'tr' ? 'PWA Olarak Yükle' : 'Install as PWA'}</span>
            </button>
          )}
          {!Capacitor.isNativePlatform() && (
            <a
              href={APK_DOWNLOAD_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="refik-navy-btn flex flex-1 items-center justify-center gap-1.5 px-3 py-2 text-xs no-underline"
            >
              <DownloadCloud className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              <span>{lang === 'tr' ? 'Android APK İndir' : 'Download Android APK'}</span>
            </a>
          )}
          <button
            type="button"
            disabled={otaChecking}
            onClick={() => void handleCheckOta()}
            className="refik-navy-btn flex flex-1 items-center justify-center gap-1.5 px-3 py-2 text-xs"
          >
            <RefreshCw className={`h-3.5 w-3.5 text-[var(--accent-gold)] ${otaChecking ? 'animate-spin' : ''}`} />
            <span>
              {otaChecking
                ? lang === 'tr'
                  ? 'Kontrol ediliyor...'
                  : 'Checking...'
                : lang === 'tr'
                ? 'Güncellemeleri Kontrol Et'
                : 'Check for Updates'}
            </span>
          </button>

          {otaInfo?.isOtaActive && (
            <button
              type="button"
              onClick={() => void resetOtaToBuiltin()}
              className="flex items-center gap-1 rounded-xl border border-[var(--border-subtle)] px-2.5 py-2 text-[11px] font-bold"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{lang === 'tr' ? 'Varsayılana Dön' : 'Reset'}</span>
            </button>
          )}
        </div>

        {pwaHint && (
          <p className="rounded-xl bg-[var(--bg-elevated)] p-2.5 text-xs text-[var(--text-secondary)]">
            {pwaHint}
          </p>
        )}
        {otaResult && (
          <div className="rounded-xl bg-[var(--bg-elevated)] p-2.5 text-xs">
            {otaResult.status === 'up_to_date' && (
              <p className="font-semibold text-[var(--success)]">
                {lang === 'tr' ? 'Uygulamanız en güncel sürümde.' : 'Your app is up to date.'}
              </p>
            )}
            {otaResult.status === 'offline' && (
              <p className="text-[var(--text-secondary)]">
                {lang === 'tr'
                  ? 'İnternet bağlantısı yok; çevrimdışı sürümünüz sorunsuz çalışmaya devam eder.'
                  : 'Offline — your installed version continues working normally.'}
              </p>
            )}
            {otaResult.status === 'unsupported' && (
              <p className="text-[var(--text-secondary)]">
                {lang === 'tr'
                  ? 'OTA otomatik güncelleme Android uygulamasında aktiftir.'
                  : 'OTA auto-update is active on the Android app.'}
              </p>
            )}
            {otaResult.status === 'error' && (
              <p className="text-[var(--text-secondary)]">
                {lang === 'tr'
                  ? 'Güncelleme sunucusuna şu an ulaşılamadı; daha sonra otomatik tekrar denenecektir.'
                  : 'Update server unreachable right now; will retry automatically later.'}
              </p>
            )}
            {otaResult.status === 'ready' && (
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold text-[var(--success)]">
                  {lang === 'tr'
                    ? `v${otaResult.version} indirildi ve hazır!`
                    : `v${otaResult.version} downloaded and ready!`}
                </span>
                <button
                  type="button"
                  onClick={() => void applyOtaUpdateNow()}
                  className="refik-gold-btn px-3 py-1 text-[11px]"
                >
                  {lang === 'tr' ? 'Şimdi Uygula' : 'Apply Now'}
                </button>
              </div>
            )}
            {otaResult.status === 'native_required' && (
              <div className="flex items-center justify-between gap-2">
                <span className="font-bold">
                  {lang === 'tr'
                    ? `Yeni APK paketi hazır (v${otaResult.version})`
                    : `New APK package ready (v${otaResult.version})`}
                </span>
                {otaResult.apkUrl && (
                  <button
                    type="button"
                    onClick={() => void openOtaApkUrl(otaResult.apkUrl!)}
                    className="refik-gold-btn px-3 py-1 text-[11px]"
                  >
                    {lang === 'tr' ? 'İndir' : 'Download'}
                  </button>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* About / Developer Info */}
      <section className="refik-card space-y-2.5 p-4">
        <div className="flex items-center gap-2">
          <Info className="h-4 w-4 text-[var(--accent-gold)]" />
          <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Hakkında' : 'About'}
          </h3>
        </div>
        <div className="divide-y divide-[var(--border-subtle)] text-xs">
          <div className="flex items-center justify-between py-2">
            <span className="text-[var(--text-secondary)]">
              {lang === 'tr' ? 'Sürüm' : 'Version'}
            </span>
            <span className="font-bold">
              v{otaInfo?.activeOtaVersion || APP_BUNDLE_VERSION}
            </span>
          </div>
          <div className="flex items-center justify-between py-2">
            <span className="text-[var(--text-secondary)]">
              {lang === 'tr' ? 'Geliştirici' : 'Developer'}
            </span>
            <a
              href="https://github.com/strangerforge"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-[var(--accent-gold-text)] underline-offset-2 hover:underline"
            >
              <span>strangerforge</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* Local Data Reset */}
      <section className="refik-card p-4">
        {!confirmClear ? (
          <button
            type="button"
            onClick={() => setConfirmClear(true)}
            className="flex w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--danger)]/15 py-2.5 text-xs font-bold text-[var(--danger)]"
          >
            <Trash2 className="h-4 w-4" />
            <span>{lang === 'tr' ? 'Yerel Verileri Sıfırla' : 'Reset Local Data'}</span>
          </button>
        ) : (
          <div className="space-y-2 text-center text-xs">
            <p className="font-bold text-[var(--danger)]">
              {lang === 'tr' ? 'Telefondaki tüm kayıtlar silinsin mi?' : 'Clear all local app data?'}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="refik-card flex-1 py-2 font-bold"
              >
                {t('cancel')}
              </button>
              <button
                type="button"
                onClick={() => {
                  void resetAllAppData();
                  setConfirmClear(false);
                }}
                className="flex-1 rounded-xl bg-[var(--danger)] py-2 font-bold text-white"
              >
                {lang === 'tr' ? 'Evet, Sıfırla' : 'Yes, Reset'}
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
