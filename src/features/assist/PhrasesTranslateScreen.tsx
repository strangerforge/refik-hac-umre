import React, { useState } from 'react';
import { Maximize2, Mic, ExternalLink, X, ArrowLeftRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { PHRASE_CARDS, type PhraseCard } from '../../data/phrases';
import { AudioBar } from '../../components/AudioBar';
import {
  resolveAiProvider,
  translateWithAi,
  type TranslateDirection,
} from '../../services/aiProvider';

const CATS: Array<{ id: 'all' | PhraseCard['category']; tr: string; en: string }> = [
  { id: 'all', tr: 'Tümü', en: 'All' },
  { id: 'taksi', tr: 'Taksi', en: 'Taxi' },
  { id: 'otel', tr: 'Otel', en: 'Hotel' },
  { id: 'eczane', tr: 'Eczane', en: 'Pharmacy' },
  { id: 'market', tr: 'Market', en: 'Market' },
  { id: 'harem', tr: 'Harem', en: 'Haram' },
  { id: 'acil', tr: 'Acil', en: 'Emergency' },
];

export function PhrasesTranslateScreen() {
  const { settings } = useApp();
  const { lang } = useTranslation();
  const [cat, setCat] = useState<'all' | PhraseCard['category']>('all');
  const [bigCard, setBigCard] = useState<PhraseCard | null>(null);
  const [direction, setDirection] = useState<TranslateDirection>('to_ar');
  const [liveInput, setLiveInput] = useState('');
  const [liveOutput, setLiveOutput] = useState('');
  const [liveStatus, setLiveStatus] = useState('');

  const cards = PHRASE_CARDS.filter((c) => cat === 'all' || c.category === cat);

  const handleVoiceMic = () => {
    const SpeechRec =
      (window as Window & { SpeechRecognition?: new () => any; webkitSpeechRecognition?: new () => any }).SpeechRecognition ||
      (window as Window & { webkitSpeechRecognition?: new () => any }).webkitSpeechRecognition;

    if (!SpeechRec || navigator.onLine === false) {
      setLiveStatus(
        lang === 'tr'
          ? 'İnternet yok veya cihaz ses tanıma kapalı — aşağıdaki internetsiz Arapça kartları büyük ekranla gösterebilir ve sesli okutabilirsiniz.'
          : 'Offline or voice recognition unavailable — use the offline Arabic phrase cards below.'
      );
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = direction === 'from_ar' ? 'ar-SA' : lang === 'tr' ? 'tr-TR' : 'en-US';
      rec.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript ?? '';
        setLiveInput(transcript);
      };
      rec.onerror = () =>
        setLiveStatus(
          lang === 'tr'
            ? 'Mikrofon izni verilmedi; metni yazarak veya çevrimdışı kartlarla devam edebilirsiniz.'
            : 'Microphone unavailable; type text or use offline cards.'
        );
      rec.start();
      setLiveStatus(lang === 'tr' ? 'Dinleniyor...' : 'Listening...');
    } catch {
      setLiveStatus(lang === 'tr' ? 'Çevrimdışı kartlar aktif.' : 'Offline cards ready.');
    }
  };

  const handleLiveTranslate = async () => {
    if (!liveInput.trim()) return;
    if (navigator.onLine === false || !resolveAiProvider(settings)) {
      setLiveOutput('');
      setLiveStatus(
        lang === 'tr'
          ? 'İnternetsiz modda hazır Arapça konuşma kartları çalışır. Çevrimiçi canlı çeviri için Ayarlar’dan ücretsiz Google Gemini veya kendi API anahtarınızı ekleyebilir ya da Google Çeviri’de açabilirsiniz.'
          : 'Offline phrase cards are active. Add a free Google Gemini or personal API key in Settings for inline online translation, or open Google Translate.'
      );
      return;
    }

    setLiveStatus(lang === 'tr' ? 'Çevriliyor...' : 'Translating...');
    const res = await translateWithAi(liveInput, settings, lang, undefined, direction);
    if (res.ok && res.text) {
      setLiveOutput(res.text);
      setLiveStatus(
        res.provider === 'gemini'
          ? lang === 'tr'
            ? 'Google Gemini ile çevrildi'
            : 'Translated with Google Gemini'
          : ''
      );
      return;
    }

    setLiveOutput('');
    if (res.error === 'timeout') {
      setLiveStatus(
        lang === 'tr'
          ? 'Bağlantı zaman aşımına uğradı; çevrimdışı konuşma kartlarını kullanabilirsiniz.'
          : 'Request timed out; use offline phrase cards.'
      );
    } else if (res.error === 'http_error') {
      setLiveStatus(
        lang === 'tr'
          ? `Çeviri servisi hata döndürdü (${res.status}); çevrimdışı kartları kullanabilirsiniz.`
          : `Translation service error (${res.status}); use offline cards.`
      );
    } else {
      setLiveStatus(
        lang === 'tr'
          ? 'Bağlantı yok; çevrimdışı kartları kullanabilirsiniz.'
          : 'Connection failed; use offline cards.'
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* Live Translate (with offline fallback) */}
      <section className="refik-navy-card space-y-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-serif-title text-base font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Canlı Arapça Çeviri & Konuşma Kartları' : 'Live Arabic Translate & Offline Phrase Cards'}
          </h2>
          <button
            type="button"
            onClick={() => {
              setDirection((d) => (d === 'to_ar' ? 'from_ar' : 'to_ar'));
              setLiveOutput('');
            }}
            className="flex shrink-0 items-center gap-1 rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-[var(--accent-gold)]"
          >
            <ArrowLeftRight className="h-3 w-3" />
            <span>
              {direction === 'to_ar'
                ? lang === 'tr'
                  ? 'TR → AR'
                  : 'EN → AR'
                : lang === 'tr'
                ? 'AR → TR'
                : 'AR → EN'}
            </span>
          </button>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            dir={direction === 'from_ar' ? 'rtl' : 'ltr'}
            value={liveInput}
            onChange={(e) => setLiveInput(e.target.value)}
            placeholder={
              direction === 'from_ar'
                ? lang === 'tr'
                  ? 'Arapça cümle yazın...'
                  : 'Type Arabic phrase...'
                : lang === 'tr'
                ? 'Çevirmek istediğiniz cümle (Türkçe)...'
                : 'Type phrase to translate...'
            }
            className="flex-1 rounded-xl bg-white/10 px-3 py-2 text-xs text-white placeholder:text-white/60 outline-none"
          />
          <button
            type="button"
            onClick={handleVoiceMic}
            aria-label="Mikrofon"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-gold)] text-[#0F1D3A]"
          >
            <Mic className="h-4 w-4" />
          </button>
        </div>
        <div className="flex gap-2 text-xs">
          <button
            type="button"
            onClick={handleLiveTranslate}
            className="refik-gold-btn flex-1 py-2"
          >
            {lang === 'tr' ? 'Çevir' : 'Translate'}
          </button>
          <a
            href={`https://translate.google.com/?sl=${direction === 'from_ar' ? 'ar' : lang}&tl=${
              direction === 'from_ar' ? lang : 'ar'
            }&text=${encodeURIComponent(liveInput)}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 font-bold"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Google</span>
          </a>
        </div>
        {liveOutput && (
          <div className="space-y-2 rounded-xl bg-white/10 p-3">
            <p className="text-sm leading-relaxed whitespace-pre-line">{liveOutput}</p>
            <AudioBar
              label={lang === 'tr' ? 'Çeviriyi Sesli Oku' : 'Speak Translation'}
              text={liveOutput}
              speechLang={direction === 'to_ar' ? 'ar-SA' : lang === 'tr' ? 'tr-TR' : 'en-US'}
            />
          </div>
        )}
        {liveStatus && <p className="text-[11px] text-[var(--accent-gold)]">{liveStatus}</p>}
      </section>

      {/* Category Chips */}
      <div className="flex gap-1.5 overflow-x-auto pb-1 text-xs">
        {CATS.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`shrink-0 rounded-full px-3 py-1 font-bold ${
              cat === c.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'refik-card'
            }`}
          >
            {c[lang]}
          </button>
        ))}
      </div>

      {/* Offline Large-Print + Audio Phrase Cards */}
      <div className="space-y-2.5">
        {cards.map((card) => (
          <div key={card.id} className="refik-card space-y-2 p-3.5">
            <div className="flex items-start justify-between gap-2">
              <p className="text-sm font-bold">{lang === 'tr' ? card.tr : card.en}</p>
              <button
                type="button"
                onClick={() => setBigCard(card)}
                aria-label="Büyüt"
                className="rounded-lg bg-[var(--bg-elevated)] p-1.5 text-[var(--accent-gold)]"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
            <p className="arabic-text rounded-xl bg-[var(--bg-navy)] p-3 text-xl text-white">
              {card.arabic}
            </p>
            <p className="text-xs italic text-[var(--text-secondary)]">{card.pronunciationTr}</p>
            <AudioBar
              label={lang === 'tr' ? 'Arapça Seslendir' : 'Speak Arabic'}
              text={card.arabic}
              speechLang="ar-SA"
            />
          </div>
        ))}
      </div>

      {bigCard && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0A1224] p-6 text-center text-white">
          <div className="flex justify-end">
            <button type="button" onClick={() => setBigCard(null)} className="rounded-full bg-white/15 p-2">
              <X className="h-6 w-6" />
            </button>
          </div>
          <div className="space-y-6">
            <p className="arabic-text text-center text-4xl font-bold leading-relaxed text-[#E5B44B]">
              {bigCard.arabic}
            </p>
            <p className="text-lg font-bold">{lang === 'tr' ? bigCard.tr : bigCard.en}</p>
            <p className="text-sm opacity-75">{bigCard.pronunciationTr}</p>
          </div>
          <p className="text-xs opacity-50">Refik · Çevrimdışı Konuşma Kartı</p>
        </div>
      )}
    </div>
  );
}
