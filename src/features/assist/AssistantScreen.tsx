import React, { useState } from 'react';
import { Send, Bot } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { answerOfflineQuestion, type AssistantAnswer } from '../../services/offlineAssistant';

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

    // Always try user's optional BYOK online AI if online & configured; otherwise instant offline Diyanet Q&A
    if (navigator.onLine !== false && settings.byokApiKey) {
      setLoading(true);
      try {
        const endpoint =
          settings.byokEndpoint || 'https://api.openai.com/v1/chat/completions';
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${settings.byokApiKey}`,
          },
          body: JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
              {
                role: 'system',
                content: `Answer concisely in ${lang === 'tr' ? 'Turkish' : 'English'} following Diyanet Hajj & Umrah fiqh for ${settings.madhhab} madhhab.`,
              },
              { role: 'user', content: clean },
            ],
          }),
        });
        const json = await res.json();
        const content = json.choices?.[0]?.message?.content;
        if (content) {
          setMessages((prev) => [
            { q: clean, a: { title: clean, answer: content, source: 'BYOK Yapay Zekâ (Genel Rehberlik)', isOffline: false } },
            ...prev,
          ]);
          setLoading(false);
          return;
        }
      } catch {
        // Fall back seamlessly to offline engine
      }
      setLoading(false);
    }

    const offlineAns = answerOfflineQuestion(clean, settings.madhhab, lang);
    setMessages((prev) => [{ q: clean, a: offlineAns }, ...prev]);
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

      <div className="space-y-3">
        {messages.map((m, idx) => (
          <div key={idx} className="refik-card space-y-2 p-4">
            <p className="text-xs font-bold text-[var(--accent-gold)]">Soru: {m.q}</p>
            <p className="text-xs font-bold">{m.a.title}</p>
            <p className="text-xs leading-relaxed">{m.a.answer}</p>
            <div className="flex items-center justify-between text-[10px] text-[var(--text-secondary)]">
              <span>{t('source')}: {m.a.source}</span>
              <span className="rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 font-bold">
                {m.a.isOffline ? t('offlineBadge') : 'Online AI'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
