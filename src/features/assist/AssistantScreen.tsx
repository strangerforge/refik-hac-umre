import React, { useState } from 'react';
import { Send, Bot, AlertCircle } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { answerOfflineQuestion, type AssistantAnswer } from '../../services/offlineAssistant';
import { askAiAssistant, resolveAiProvider } from '../../services/aiProvider';

const QUICK_PROMPTS = [
  'Tavafta abdest bozulursa ne yapmalıyım?',
  'İhramda kokusuz sabun kullanılır mı?',
  'Telbiye ne zaman kesilir?',
  'Kadın özel hâlindeyken tavaf yapabilir mi?',
];

export function AssistantScreen() {
  const { settings } = useApp();
  const { lang, t } = useTranslation();
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Array<{ q: string; a: AssistantAnswer }>>([]);
  const [loading, setLoading] = useState(false);

  const ask = async (qText: string) => {
    const clean = qText.trim();
    if (!clean) return;
    setInput('');

    // Try user's optional free Gemini or BYOK online AI when online & configured; otherwise instant offline Diyanet Q&A
    if (navigator.onLine !== false && resolveAiProvider(settings)) {
      setLoading(true);
      const res = await askAiAssistant(clean, settings, settings.madhhab, lang, undefined, {
        gender: settings.gender,
        femaleSpecialMode: settings.femaleSpecialMode,
      });
      setLoading(false);
      if (res.ok && res.text) {
        const srcLabel =
          res.provider === 'gemini'
            ? 'Google Gemini (Genel Rehberlik)'
            : 'BYOK Yapay Zekâ (Genel Rehberlik)';
        setMessages((prev) => [
          ...prev,
          { q: clean, a: { title: clean, answer: res.text!, source: srcLabel, isOffline: false } },
        ]);
        return;
      }
      // Fall back seamlessly to offline engine on timeout / HTTP error / offline
    }

    const offlineAns = answerOfflineQuestion(clean, settings.madhhab, lang);
    setMessages((prev) => [...prev, { q: clean, a: offlineAns }]);
  };

  return (
    <div className="space-y-4">
      <section className="refik-navy-card space-y-2 p-4">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-[var(--accent-gold)]" />
          <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? 'Umre & Hac Soru-Cevap Asistanı' : 'Umrah & Hajj Q&A Assistant'}
          </h2>
        </div>
        <p className="text-xs opacity-85">
          {lang === 'tr'
            ? 'İnternet yokken Diyanet İlmihali, SSS, İhram Yasakları ve 90+ Sözlük içinde akıllı arama yapar; dilerseniz Ayarlar’dan kendi yapay zekâ anahtarınızı bağlayabilirsiniz.'
            : 'Works offline across our Diyanet Fiqh library; optionally connect your own AI key in Settings.'}
        </p>
      </section>

      <div className="flex flex-wrap gap-1.5">
        {QUICK_PROMPTS.map((qp) => (
          <button
            key={qp}
            type="button"
            onClick={() => void ask(qp)}
            className="refik-card px-2.5 py-1.5 text-[11px] font-semibold"
          >
            {qp}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          void ask(input);
        }}
        className="refik-card flex items-center gap-2 p-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={lang === 'tr' ? 'Umre veya hac sorunuzu yazın...' : 'Ask an Umrah or Hajj question...'}
          className="flex-1 bg-transparent px-2 text-sm outline-none"
        />
        <button
          type="submit"
          disabled={loading}
          className="refik-gold-btn flex h-9 w-9 items-center justify-center"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>

      {/* Natural chronological chat-bubble flow */}
      <div className="space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className="space-y-2">
            {/* User bubble (right) */}
            <div className="flex justify-end">
              <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-[var(--bg-navy)] px-3.5 py-2.5 text-xs font-semibold text-[#F7F3EA] shadow-sm">
                {m.q}
              </div>
            </div>
            {/* Assistant bubble (left) */}
            <div className="flex justify-start">
              <div className="refik-card max-w-[92%] space-y-1.5 rounded-2xl rounded-tl-sm p-3.5">
                <p className="text-xs font-bold text-[var(--accent-gold-text)]">{m.a.title}</p>
                <p className="text-xs leading-relaxed whitespace-pre-line">{m.a.answer}</p>
                <div className="flex items-center justify-between gap-2 pt-1 text-[10px] text-[var(--text-secondary)]">
                  <span>{t('source')}: {m.a.source}</span>
                  <span className="rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 font-bold">
                    {m.a.isOffline ? t('offlineBadge') : 'Online AI'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Diyanet / Scholar Fiqh Caution Disclaimer */}
      <div
        role="note"
        className="flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3 text-[11px] leading-relaxed text-[var(--text-secondary)]"
      >
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-gold-text)]" />
        <span>
          {lang === 'tr'
            ? 'Bu asistan genel bilgilendirme amaçlıdır. Kesin fıkhî hüküm veya özel durumlar için Diyanet İşleri Başkanlığı Din İşleri Yüksek Kurulu’na (Alo 190) ya da kafile din görevlinize danışınız.'
            : 'For general guidance only. For definitive religious rulings, please consult Diyanet or a qualified Islamic scholar.'}
        </span>
      </div>
    </div>
  );
}
