import React, { useState } from 'react';
import { Users, Share2, MapPin, Trophy, Plus } from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { Share } from '@capacitor/share';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { storage } from '../../services/storage';
import { decodeFamilyPin, encodeFamilyPin, generateFamilyCode } from '../../services/familyCode';
import type { FamilyPin } from '../../types/app';

export function FamilyCommunityScreen() {
  const { sessions } = useApp();
  const { lang } = useTranslation();
  const [tab, setTab] = useState<'family' | 'community' | 'goals'>('family');
  const [familyCode, setFamilyCode] = useState(() =>
    storage.get<string>('family_code', generateFamilyCode())
  );
  const [pinLabel, setPinLabel] = useState('Kapı 79 Buluşma Noktası');
  const [importText, setImportText] = useState('');
  const [savedPins, setSavedPins] = useState<FamilyPin[]>(() =>
    storage.get<FamilyPin[]>('family_pins', [])
  );
  const [status, setStatus] = useState('');
  const [tripNote, setTripNote] = useState('Uhud Dağı & Kuba Mescidi taksi paylaşımı · Yarın 08:00');

  const handleCreateSharePin = async () => {
    storage.set('family_code', familyCode);
    let lat = 21.4225;
    let lng = 39.8262;
    try {
      const pos = await Geolocation.getCurrentPosition({ timeout: 6000 });
      lat = pos.coords.latitude;
      lng = pos.coords.longitude;
    } catch {
      // Fallback Haram coordinate
    }
    const codeStr = encodeFamilyPin(familyCode, pinLabel, lat, lng);
    const msg = `Refik Aile Konumu (${familyCode})\n${pinLabel}\nHarita: https://maps.google.com/?q=${lat.toFixed(6)},${lng.toFixed(6)}\n\nUygulamaya eklemek için kod:\n${codeStr}`;
    try {
      await Share.share({ title: `Refik Aile Kodu ${familyCode}`, text: msg });
    } catch {
      if (navigator.clipboard) await navigator.clipboard.writeText(msg).catch(() => undefined);
    }
    setStatus(
      lang === 'tr'
        ? 'Sunucusuz aile konum kodu oluşturuldu ve paylaşıma hazır!'
        : 'Serverless family location code ready to share!'
    );
  };

  const handleImportPin = () => {
    const pin = decodeFamilyPin(importText);
    if (!pin) {
      setStatus(lang === 'tr' ? 'Geçerli bir REFIK-PIN kodu yapıştırın.' : 'Paste a valid REFIK-PIN code.');
      return;
    }
    const next = [pin, ...savedPins];
    setSavedPins(next);
    storage.set('family_pins', next);
    setImportText('');
    setStatus(lang === 'tr' ? 'Aile buluşma pini telefonunuza eklendi!' : 'Family pin saved locally!');
  };

  const handleShareCommunityPlan = async () => {
    const text = `Refik Kafile / Gezi Planı:\n${tripNote}`;
    try {
      await Share.share({ title: 'Refik Gezi Planı', text });
    } catch {
      if (navigator.clipboard) await navigator.clipboard.writeText(text).catch(() => undefined);
    }
    setStatus(lang === 'tr' ? 'Gezi/taksi planı paylaşıma hazır.' : 'Trip plan ready to share.');
  };

  const totalTawafs = sessions.filter((s) => s.tawafLaps >= 7).length;
  const totalSays = sessions.filter((s) => s.sayLaps >= 7).length;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 rounded-2xl bg-[var(--bg-elevated)] p-1 text-xs font-bold">
        {[
          { id: 'family' as const, tr: 'Aile Kodu', en: 'Family Code' },
          { id: 'community' as const, tr: 'Kafile / Gezi', en: 'Group Plans' },
          { id: 'goals' as const, tr: 'Manevi Hedef', en: 'Goals' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`rounded-xl py-2 ${
              tab === t.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : ''
            }`}
          >
            {t[lang]}
          </button>
        ))}
      </div>

      {tab === 'family' && (
        <>
          <section className="refik-navy-card space-y-2.5 p-4">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5 text-sm font-bold text-[var(--accent-gold)]">
                <Users className="h-4 w-4" />
                {lang === 'tr' ? 'Üyeliksiz & Sunucusuz Aile Kodu' : 'Serverless Family Code'}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-0.5 font-mono text-xs font-extrabold text-[var(--accent-gold)]">
                {familyCode}
              </span>
            </div>
            <p className="text-xs opacity-85">
              {lang === 'tr'
                ? 'Hiçbir veri sunucuya gitmez: buluşma noktanızı veya anlık konumunuzu kısa kodla WhatsApp/SMS’ten ailenize gönderin.'
                : 'Zero central servers: share meeting pins directly via WhatsApp/SMS.'}
            </p>
            <input
              type="text"
              value={pinLabel}
              onChange={(e) => setPinLabel(e.target.value)}
              className="w-full rounded-xl bg-white/10 px-3 py-2 text-xs text-white outline-none"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleCreateSharePin}
                className="refik-gold-btn flex flex-1 items-center justify-center gap-1.5 py-2.5 text-xs"
              >
                <Share2 className="h-4 w-4" />
                <span>{lang === 'tr' ? 'Konum Kodu Paylaş' : 'Share Pin Code'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const nextCode = generateFamilyCode();
                  setFamilyCode(nextCode);
                  storage.set('family_code', nextCode);
                }}
                className="rounded-xl bg-white/15 px-3 py-2 text-xs font-bold"
              >
                {lang === 'tr' ? 'Yeni Kod' : 'New'}
              </button>
            </div>
          </section>

          <section className="refik-card space-y-2 p-4">
            <h3 className="text-xs font-bold">
              {lang === 'tr' ? 'Aileden Gelen Konum Kodunu Ekle' : 'Import Family Pin Code'}
            </h3>
            <input
              type="text"
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder="REFIK-PIN|RFK-123|..."
              className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-xs outline-none"
            />
            <button
              type="button"
              onClick={handleImportPin}
              className="refik-navy-btn flex w-full items-center justify-center gap-1.5 py-2 text-xs"
            >
              <Plus className="h-4 w-4 text-[var(--accent-gold)]" />
              <span>{lang === 'tr' ? 'Buluşma Noktası Ekle' : 'Add Pin'}</span>
            </button>
          </section>

          {savedPins.map((p, i) => (
            <div key={i} className="refik-card flex items-center justify-between p-3 text-xs">
              <div>
                <p className="font-bold">
                  {p.label} <span className="text-[var(--accent-gold)]">({p.code})</span>
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">
                  {p.lat.toFixed(5)}, {p.lng.toFixed(5)}
                </p>
              </div>
              <MapPin className="h-4 w-4 text-[var(--accent-gold)]" />
            </div>
          ))}
        </>
      )}

      {tab === 'community' && (
        <section className="refik-card space-y-3 p-4">
          <h3 className="text-sm font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Kafile / Taksi Paylaşım Planı Hazırla' : 'Group / Taxi Share Composer'}
          </h3>
          <p className="text-xs text-[var(--text-secondary)]">
            {lang === 'tr'
              ? 'Verilerinizi dış sunucuya açmadan, kendi kafile veya aile WhatsApp grubunuzda paylaşacağınız gezi/taksi planını tek tıkla hazırlayın.'
              : 'Compose and share trip/taxi plans directly with your own group without exposing personal data to external servers.'}
          </p>
          <div className="flex flex-wrap gap-1.5 text-[11px]">
            {[
              'Uhud Dağı & Kuba Mescidi taksi paylaşımı',
              'Hira Mağarası sabah ziyareti',
              'Cidde Havalimanı → Mekke ortak transfer',
              'Medine → Mekke ulaşım paylaşımı',
            ].map((tpl) => (
              <button
                key={tpl}
                type="button"
                onClick={() => setTripNote(tpl)}
                className="rounded-full bg-[var(--bg-elevated)] px-2.5 py-1 font-semibold"
              >
                + {tpl}
              </button>
            ))}
          </div>
          <textarea
            rows={3}
            value={tripNote}
            onChange={(e) => setTripNote(e.target.value)}
            className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-2.5 text-xs outline-none"
          />
          <button
            type="button"
            onClick={handleShareCommunityPlan}
            className="refik-gold-btn flex w-full items-center justify-center gap-1.5 py-2.5 text-xs"
          >
            <Share2 className="h-4 w-4" />
            <span>{lang === 'tr' ? 'Kafilenle Paylaş' : 'Share With Group'}</span>
          </button>
        </section>
      )}

      {tab === 'goals' && (
        <section className="refik-navy-card space-y-3 p-4 text-center">
          <Trophy className="mx-auto h-10 w-10 text-[var(--accent-gold)]" />
          <h3 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Manevi Hedeflerim (Gizli & Yerel)' : 'Personal Spiritual Goals'}
          </h3>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-2xl font-extrabold text-[var(--accent-gold)]">{totalTawafs}</p>
              <p className="opacity-80">{lang === 'tr' ? 'Tamamlanan Tavaf' : 'Completed Tawafs'}</p>
            </div>
            <div className="rounded-xl bg-white/10 p-3">
              <p className="text-2xl font-extrabold text-[var(--accent-gold)]">{totalSays}</p>
              <p className="opacity-80">{lang === 'tr' ? 'Tamamlanan Sa’y' : 'Completed Sa’y'}</p>
            </div>
          </div>
          <p className="text-xs opacity-80">
            {lang === 'tr'
              ? 'Hedefleriniz yalnızca kendi telefonunuzda tutulur; dilerseniz ailenizle paylaşarak birbirinizi teşvik edebilirsiniz.'
              : 'Your milestones stay private on your phone; share voluntarily to motivate family.'}
          </p>
        </section>
      )}

      {status && <p className="text-center text-xs text-[var(--accent-gold)]">{status}</p>}
    </div>
  );
}
