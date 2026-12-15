import React from 'react';
import { Wifi, ExternalLink } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { ESIM_PROVIDERS } from '../../data/esimGuide';

export function EsimGuideScreen() {
  const { lang } = useTranslation();
  return (
    <div className="space-y-4">
      <section className="refik-navy-card space-y-2 p-4">
        <div className="flex items-center gap-2">
          <Wifi className="h-5 w-5 text-[var(--accent-gold)]" />
          <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Suudi Arabistan eSIM Rehberi' : 'Saudi Arabia eSIM Guide'}
          </h2>
        </div>
        <p className="text-xs leading-relaxed opacity-90">
          {lang === 'tr'
            ? 'Refik içinde ücretli satış veya komisyon yoktur. Yola çıkmadan önce güvenilir resmî sağlayıcılardan internet paketi kurabilmeniz için tarafsız rehber ve kurulum adımları aşağıdadır.'
            : 'Refik has zero in-app sales or commissions. Below is an unbiased guide to official Saudi & travel eSIM providers.'}
        </p>
      </section>

      <section className="refik-card space-y-1.5 p-4 text-xs">
        <h3 className="font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Kurulum Adımları (3 Dakika)' : 'Setup Steps (3 Minutes)'}
        </h3>
        <ol className="list-decimal space-y-1 pl-4 leading-relaxed">
          {lang === 'tr' ? (
            <>
              <li>Telefonunuzun eSIM desteğini Ayarlar → SIM Yöneticisi’nden kontrol edin.</li>
              <li>Seçtiğiniz sağlayıcıdan gelen QR kodu Türkiye’de Wi-Fi üzerindeyken okutun.</li>
              <li>Suudi Arabistan’a inince mobil veriyi eSIM hattına alın; banka SMS’leri için Türk hattınızı açık tutup veri dolaşımını kapalı bırakın.</li>
            </>
          ) : (
            <>
              <li>Check eSIM compatibility under Settings → SIM Manager on your phone.</li>
              <li>Scan the provider’s QR code on Wi-Fi before departure.</li>
              <li>Upon arrival in Saudi Arabia, set mobile data to the eSIM line and keep roaming off on your home SIM.</li>
            </>
          )}
        </ol>
      </section>

      <div className="space-y-2.5">
        {ESIM_PROVIDERS.map((p) => (
          <a
            key={p.id}
            href={p.url}
            target="_blank"
            rel="noreferrer"
            className="refik-card flex items-center justify-between gap-3 p-3.5"
          >
            <div>
              <span className="rounded-full bg-[var(--accent-gold-soft)] px-2 py-0.5 text-[10px] font-bold">
                {p.typeTr}
              </span>
              <h3 className="mt-1 text-sm font-bold">{p.name}</h3>
              <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                {lang === 'tr' ? p.noteTr : p.noteEn}
              </p>
            </div>
            <ExternalLink className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
          </a>
        ))}
      </div>
    </div>
  );
}
