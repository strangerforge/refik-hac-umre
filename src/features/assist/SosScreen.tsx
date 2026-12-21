import React, { useState } from 'react';
import { Phone, Share2, ShieldAlert, Maximize2, X } from 'lucide-react';
import { Geolocation } from '@capacitor/geolocation';
import { Share } from '@capacitor/share';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';

const EMERGENCY_NUMBERS = [
  { num: '911', tr: 'Suudi Genel Acil (Polis · Ambulans · İtfaiye)', en: 'Saudi Emergency (Police/Ambulance/Fire)' },
  { num: '997', tr: 'Suudi Ambulans (Hilal-i Ahmer)', en: 'Saudi Red Crescent Ambulance' },
  { num: '937', tr: 'Sağlık Bakanlığı 7/24 Danışma', en: 'Ministry of Health 24/7' },
  { num: '993', tr: 'Trafik Kazaları', en: 'Traffic Accidents' },
  { num: '998', tr: 'Sivil Savunma', en: 'Civil Defense' },
  { num: '920004166', tr: 'Turist Polisi', en: 'Tourist Police' },
  { num: '+903122922929', tr: 'T.C. Dışişleri Konsolosluk Çağrı Merkezi', en: 'Turkish Consular Call Center' },
  { num: '+966126601607', tr: 'T.C. Cidde Başkonsolosluğu', en: 'Turkish Consulate Jeddah' },
];

export function SosScreen() {
  const { settings, updateSettings } = useApp();
  const { lang } = useTranslation();
  const [fullscreenCard, setFullscreenCard] = useState(false);
  const [shareMsg, setShareMsg] = useState('');

  const eid = settings.emergencyId;
  const updateEid = (patch: Partial<typeof eid>) =>
    updateSettings({ emergencyId: { ...eid, ...patch } });

  const handleShareLostLocation = async () => {
    let coordLine = lang === 'tr' ? '(GPS kapalıydı)' : '(GPS off)';
    try {
      const pos = await Geolocation.getCurrentPosition({ enableHighAccuracy: true, timeout: 7000 });
      coordLine = `https://maps.google.com/?q=${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`;
    } catch {
      // Share text even without GPS
    }
    const text = `ACİL / KAYBOLDUM — ${eid.fullName || 'Refik Kullanıcısı'}\nOtel: ${eid.hotelName || settings.trip.hotelName || '-'}${eid.hotelAddress ? `\nOtel Adresi: ${eid.hotelAddress}` : ''}${eid.medicalNotes ? `\nSağlık Notu: ${eid.medicalNotes}` : ''}\nKonumum: ${coordLine}`;
    try {
      await Share.share({ title: 'ACİL Konum Paylaşımı', text });
      setShareMsg(lang === 'tr' ? 'Konum paylaşım ekranı açıldı.' : 'Share sheet opened.');
    } catch {
      if (navigator.clipboard) await navigator.clipboard.writeText(text).catch(() => undefined);
      setShareMsg(lang === 'tr' ? 'Acil konum metni panoya kopyalandı.' : 'Emergency text copied.');
    }
  };

  return (
    <div className="space-y-4">
      {/* Lost / Instant Location Share Hero */}
      <section className="rounded-2xl bg-[var(--danger)] p-4 text-white shadow">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-6 w-6" />
          <h2 className="font-serif-title text-lg font-bold">
            {lang === 'tr' ? 'Kayboldum / Acil Yardım (SOS)' : 'I Am Lost / Emergency (SOS)'}
          </h2>
        </div>
        <p className="mt-1 text-xs opacity-90">
          {lang === 'tr'
            ? 'Sakin olun: tek dokunuşla konumunuzu yakınıza gönderin, 3 dilli kimlik kartını görevliye gösterin veya 911’i arayın.'
            : 'Stay calm: share your GPS, show the 3-language ID card to staff, or call 911.'}
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleShareLostLocation}
            className="flex items-center justify-center gap-1.5 rounded-xl bg-white py-2.5 text-xs font-extrabold text-[var(--danger)]"
          >
            <Share2 className="h-4 w-4" />
            <span>{lang === 'tr' ? 'Konumumu Gönder' : 'Share My GPS'}</span>
          </button>
          <a
            href="tel:911"
            className="flex items-center justify-center gap-1.5 rounded-xl bg-black/30 py-2.5 text-xs font-extrabold text-white"
          >
            <Phone className="h-4 w-4" />
            <span>911 {lang === 'tr' ? 'Ara' : 'Call'}</span>
          </a>
        </div>
        {shareMsg && <p className="mt-2 text-xs font-semibold">{shareMsg}</p>}
      </section>

      {/* 3-Language Emergency ID Card (AR / EN / TR) */}
      <section className="refik-navy-card space-y-2.5 p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="arabic-text text-lg font-bold text-[var(--accent-gold)]">بطاقة الطوارئ</p>
            <p className="text-xs font-bold">
              Acil Kimlik Kartı · Emergency ID Card
            </p>
          </div>
          <button
            type="button"
            onClick={() => setFullscreenCard(true)}
            className="flex items-center gap-1 rounded-xl bg-[var(--accent-gold)] px-3 py-1.5 text-xs font-bold text-[#0F1D3A]"
          >
            <Maximize2 className="h-3.5 w-3.5" />
            <span>{lang === 'tr' ? 'Görevliye Göster' : 'Fullscreen'}</span>
          </button>
        </div>

        <p className="arabic-text rounded-xl bg-white/10 p-2.5 text-sm">
          أنا حاج / معتمر تائه، أرجو مساعدتي للوصول إلى فندقي أو الاتصال بقريبي
        </p>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <input
            type="text"
            value={eid.fullName}
            onChange={(e) => updateEid({ fullName: e.target.value })}
            placeholder="Ad Soyad / Name"
            className="col-span-2 rounded-xl bg-white/10 px-3 py-2 text-white placeholder:text-white/60 outline-none"
          />
          <input
            type="text"
            value={eid.hotelName}
            onChange={(e) => updateEid({ hotelName: e.target.value })}
            placeholder="Otel / Hotel"
            className="rounded-xl bg-white/10 px-3 py-2 text-white placeholder:text-white/60 outline-none"
          />
          <input
            type="text"
            value={eid.bloodType}
            onChange={(e) => updateEid({ bloodType: e.target.value })}
            placeholder="Kan Grubu (A+)"
            className="rounded-xl bg-white/10 px-3 py-2 text-white placeholder:text-white/60 outline-none"
          />
          <input
            type="text"
            value={eid.emergencyContactName}
            onChange={(e) => updateEid({ emergencyContactName: e.target.value })}
            placeholder="Acil Kişi Adı"
            className="rounded-xl bg-white/10 px-3 py-2 text-white placeholder:text-white/60 outline-none"
          />
          <input
            type="tel"
            value={eid.emergencyContactPhone}
            onChange={(e) => updateEid({ emergencyContactPhone: e.target.value })}
            placeholder="Acil Telefon (+90...)"
            className="rounded-xl bg-white/10 px-3 py-2 text-white placeholder:text-white/60 outline-none"
          />
          <input
            type="text"
            value={eid.hotelAddress ?? ''}
            onChange={(e) => updateEid({ hotelAddress: e.target.value })}
            placeholder={lang === 'tr' ? 'Otel Adresi / Bölge (العنوان)' : 'Hotel Address / District'}
            className="col-span-2 rounded-xl bg-white/10 px-3 py-2 text-white placeholder:text-white/60 outline-none"
          />
          <input
            type="text"
            value={eid.medicalNotes}
            onChange={(e) => updateEid({ medicalNotes: e.target.value })}
            placeholder={lang === 'tr' ? 'Sağlık Notu / İlaç / Alerji (ملاحظة صحية)' : 'Medical Notes / Allergies'}
            className="col-span-2 rounded-xl bg-white/10 px-3 py-2 text-white placeholder:text-white/60 outline-none"
          />
        </div>
      </section>

      {/* One-Tap Saudi & Diyanet/Consulate Dialers */}
      <section className="refik-card divide-y divide-[var(--border-subtle)] overflow-hidden">
        {EMERGENCY_NUMBERS.map((item) => (
          <div key={item.num} className="flex items-center justify-between gap-2 p-3">
            <div>
              <p className="text-xs font-bold">{lang === 'tr' ? item.tr : item.en}</p>
              <p className="font-mono text-sm font-extrabold text-[var(--accent-gold)]">
                {item.num}
              </p>
            </div>
            <a
              href={`tel:${item.num}`}
              className="flex items-center gap-1 rounded-full bg-[var(--success)] px-3.5 py-1.5 text-xs font-bold text-white"
            >
              <Phone className="h-3.5 w-3.5" />
              <span>{lang === 'tr' ? 'Ara' : 'Call'}</span>
            </a>
          </div>
        ))}
      </section>

      {/* Fullscreen Staff-Facing 3-Lang Card */}
      {fullscreenCard && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A1224] p-6 text-white">
          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => setFullscreenCard(false)}
              className="rounded-full bg-white/15 p-2"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="space-y-4 text-center">
            <p className="arabic-text text-center text-2xl font-bold text-[#E5B44B]">
              بطاقة الطوارئ · أنا تائه، أرجو المساعدة
            </p>
            <p className="text-sm font-semibold opacity-90">
              EMERGENCY ID · I AM LOST, PLEASE HELP ME REACH MY HOTEL
            </p>
            <div className="space-y-2 rounded-2xl border-2 border-[#E5B44B] bg-white/10 p-5 text-left text-base">
              <p><strong>İsim / الاسم / Name:</strong> {eid.fullName || '—'}</p>
              <p><strong>Otel / الفندق / Hotel:</strong> {eid.hotelName || settings.trip.hotelName || '—'}</p>
              <p><strong>Adres / العنوان / Address:</strong> {eid.hotelAddress || '—'}</p>
              <p><strong>Kan / فصيلة الدم / Blood:</strong> {eid.bloodType || '—'}</p>
              <p><strong>Sağlık / ملاحظة صحية / Medical:</strong> {eid.medicalNotes || '—'}</p>
              <p><strong>Acil Kişi / للطوارئ / Contact:</strong> {eid.emergencyContactName || '—'} ({eid.emergencyContactPhone || '—'})</p>
            </div>
          </div>
          <p className="text-center text-xs opacity-60">Refik: Hac & Umre Arkadaşı</p>
        </div>
      )}
    </div>
  );
}
