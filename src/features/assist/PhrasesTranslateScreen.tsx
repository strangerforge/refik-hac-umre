import React, { useState } from 'react';
import { Maximize2, Mic, ExternalLink, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { PHRASE_CARDS, type PhraseCard } from '../../data/phrases';
import { AudioBar } from '../../components/AudioBar';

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
      rec.lang = lang === 'tr' ? 'tr-TR' : 'en-US';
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
    if (navigator.onLine === false || !settings.byokApiKey) {
      setLiveOutput('');
      setLiveStatus(
        lang === 'tr'
          ? 'İnternetsiz modda hazır Arapça konuşma kartları çalışır. Çevrimiçi canlı çeviri için Ayarlar’dan kendi API anahtarınızı ekleyebilir veya Google Çeviri’de açabilirsiniz.'
          : 'Offline phrase cards are active. Add your own API key in Settings for inline online translation or open Google Translate.'
      );
      return;
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10_000);
    try {
      setLiveStatus(lang === 'tr' ? 'Çevriliyor...' : 'Translating...');
      const endpoint =
        settings.byokEndpoint || 'https://api.openai.com/v1/chat/completions';
      const res = await fetch(endpoint, {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${settings.byokApiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: 'Translate concisely between Turkish/English and Saudi Arabic with Turkish pronunciation.' },
            { role: 'user', content: liveInput },
          ],
        }),
      });
      if (!res.ok) {
        setLiveOutput('');
        setLiveStatus(
          lang === 'tr'
            ? `Çeviri servisi hata döndürdü (${res.status}); çevrimdışı kartları kullanabilirsiniz.`
            : `Translation service error (${res.status}); use offline cards.`
        );
        return;
      }
      const json = await res.json();
      setLiveOutput(json.choices?.[0]?.message?.content || '');
      setLiveStatus('');
    } catch (err) {
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      setLiveOutput('');
      setLiveStatus(
        isTimeout
          ? lang === 'tr'
            ? 'Bağlantı zaman aşımına uğradı; çevrimdışı konuşma kartlarını kullanabilirsiniz.'
            : 'Request timed out; use offline phrase cards.'
          : lang === 'tr'
          ? 'Bağlantı yok; çevrimdışı kartları kullanabilirsiniz.'
          : 'Connection failed; use offline cards.'
      );
    } finally {
      clearTimeout(timer);
    }
  };

  return (
    <div className="space-y-4">
      {/* Live Translate (with offline fallback) */}
      <section className="refik-navy-card space-y-2.5 p-4">
        <h2 className="font-serif-title text-base font-bold text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Canlı Arapça Çeviri & Konuşma Kartları' : 'Live Arabic Translate & Offline Phrase Cards'}
        </h2>
        <div className="flex gap-2">
          <input
            type="text"
            value={liveInput}
            onChange={(e) => setLiveInput(e.target.value)}
            placeholder={lang === 'tr' ? 'Çevirmek istediğiniz cümle...' : 'Type phrase to translate...'}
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
            href={`https://translate.google.com/?sl=${lang}&tl=ar&text=${encodeURIComponent(liveInput)}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 font-bold"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Google</span>
          </a>
        </div>
        {liveOutput && <p className="rounded-xl bg-white/10 p-2.5 text-sm">{liveOutput}</p>}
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
