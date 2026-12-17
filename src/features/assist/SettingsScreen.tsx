import React, { useEffect, useState } from 'react';
import { Trash2, ShieldCheck, RefreshCw, DownloadCloud, RotateCcw, Info, ExternalLink, PlusSquare } from 'lucide-react';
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
  const { settings, updateSettings, resetAllAppData } = useApp();
  const { lang, t } = useTranslation();
  const [confirmClear, setConfirmClear] = useState(false);
  const [otaInfo, setOtaInfo] = useState<OtaInfo | null>(null);
  const [otaChecking, setOtaChecking] = useState(false);
  const [otaResult, setOtaResult] = useState<OtaCheckResult | null>(null);
  const [pwaHint, setPwaHint] = useState<string | null>(null);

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
      <section className="refik-navy-card flex items-center gap-3 p-4">
        <ShieldCheck className="h-7 w-7 shrink-0 text-[var(--accent-gold)]" />
        <div>
          <h2 className="font-serif-title text-base font-bold text-[var(--accent-gold)]">
            {t('appName')}
          </h2>
          <p className="text-xs opacity-85">{t('freeNotice')}</p>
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

      {/* Optional BYOK AI Key */}
      <section className="refik-card space-y-2 p-4">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {lang === 'tr' ? 'İsteğe Bağlı Kişisel Yapay Zekâ Anahtarı' : 'Optional Personal AI Key (BYOK)'}
        </h3>
        <p className="text-[11px] text-[var(--text-secondary)]">
          {lang === 'tr'
            ? 'Boş bırakabilirsiniz — uygulama zaten çevrimdışı çalışır. İsterseniz çevrimiçi asistan/çeviri için kendi anahtarınızı yalnızca bu telefona kaydedebilirsiniz.'
            : 'Leave blank for 100% offline assistant; optionally store your own key locally.'}
        </p>
        <input
          type="password"
          value={settings.byokApiKey}
          onChange={(e) => updateSettings({ byokApiKey: e.target.value })}
          placeholder="sk-..."
          className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs outline-none"
        />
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
