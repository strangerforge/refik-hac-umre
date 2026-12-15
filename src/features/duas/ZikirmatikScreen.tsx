import React, { useState } from 'react';
import { RotateCcw, Vibrate } from 'lucide-react';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { useTranslation } from '../../i18n';
import { storage } from '../../services/storage';
import { ESMA_LIST } from '../../data/esma';

const TESBIHAT_STAGES = [
  { label: 'Sübhanallah', arabic: 'سُبْحَانَ اللَّهِ', target: 33 },
  { label: 'Elhamdülillah', arabic: 'الْحَمْدُ لِلَّهِ', target: 33 },
  { label: 'Allâhü Ekber', arabic: 'اللَّهُ أَكْبَرُ', target: 33 },
];

export function ZikirmatikScreen({ initialMode = 'tesbihat33' }: { initialMode?: 'tesbihat33' | 'free' | 'esma99' }) {
  const { lang } = useTranslation();
  const [mode, setMode] = useState<'tesbihat33' | 'free' | 'esma99'>(initialMode);
  const [count, setCount] = useState(0);
  const [stageIdx, setStageIdx] = useState(0);
  const [esmaIdx, setEsmaIdx] = useState(0);
  const [target, setTarget] = useState(33);
  const [vibrate, setVibrate] = useState(true);
  const [totalAllTime, setTotalAllTime] = useState(() => storage.get<number>('zikir_total', 0));

  const currentStage = TESBIHAT_STAGES[stageIdx];
  const currentEsma = ESMA_LIST[esmaIdx];

  const handleTap = () => {
    if (vibrate) {
      Haptics.impact({ style: ImpactStyle.Light }).catch(() => undefined);
    }
    const nextTotal = totalAllTime + 1;
    setTotalAllTime(nextTotal);
    storage.set('zikir_total', nextTotal);

    if (mode === 'tesbihat33') {
      if (count + 1 >= 33) {
        if (vibrate) Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => undefined);
        setCount(0);
        setStageIdx((s) => (s + 1) % 3);
      } else {
        setCount((c) => c + 1);
      }
    } else if (mode === 'esma99') {
      setCount((c) => c + 1);
      setEsmaIdx((i) => (i + 1) % ESMA_LIST.length);
    } else {
      if (count + 1 === target && vibrate) {
        Haptics.impact({ style: ImpactStyle.Heavy }).catch(() => undefined);
      }
      setCount((c) => c + 1);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-1.5 text-xs font-bold">
        {[
          { id: 'tesbihat33' as const, tr: '33’lü Tesbihat', en: '33x Tasbih' },
          { id: 'free' as const, tr: 'Serbest Zikir', en: 'Free Dhikr' },
          { id: 'esma99' as const, tr: '99 Esmâ Sıralı', en: '99 Names' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              setCount(0);
            }}
            className={`rounded-xl py-2 ${
              mode === m.id ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'refik-card'
            }`}
          >
            {m[lang]}
          </button>
        ))}
      </div>

      <section className="refik-navy-card flex flex-col items-center p-6 text-center">
        {mode === 'tesbihat33' && (
          <>
            <p className="arabic-text text-3xl text-[var(--accent-gold)]">{currentStage.arabic}</p>
            <p className="mt-1 text-base font-bold">{currentStage.label}</p>
          </>
        )}
        {mode === 'esma99' && (
          <>
            <p className="text-xs opacity-75">{currentEsma.num} / 99</p>
            <p className="arabic-text text-3xl text-[var(--accent-gold)]">{currentEsma.arabic}</p>
            <p className="mt-1 text-base font-bold">Yâ {currentEsma.nameTr}</p>
            <p className="mt-0.5 text-xs opacity-80">
              {lang === 'tr' ? currentEsma.meaningTr : currentEsma.meaningEn}
            </p>
          </>
        )}
        {mode === 'free' && (
          <div className="mb-2 flex items-center gap-2 text-xs">
            <span>{lang === 'tr' ? 'Hedef:' : 'Target:'}</span>
            {[33, 99, 100, 1000].map((tVal) => (
              <button
                key={tVal}
                type="button"
                onClick={() => setTarget(tVal)}
                className={`rounded-full px-2.5 py-0.5 font-bold ${
                  target === tVal ? 'bg-[var(--accent-gold)] text-[#0F1D3A]' : 'bg-white/10'
                }`}
              >
                {tVal}
              </button>
            ))}
          </div>
        )}

        {/* Giant Tap Circle */}
        <button
          type="button"
          onClick={handleTap}
          className="my-5 flex h-44 w-44 flex-col items-center justify-center rounded-full border-4 border-[var(--accent-gold)] bg-white/5 shadow-xl transition-transform active:scale-95"
        >
          <span className="text-5xl font-extrabold text-[var(--accent-gold)]">{count}</span>
          <span className="mt-1 text-xs opacity-80">
            / {mode === 'tesbihat33' ? 33 : mode === 'esma99' ? 99 : target}
          </span>
          <span className="mt-1 text-[10px] opacity-70">
            {lang === 'tr' ? 'Saymak için dokunun' : 'Tap to count'}
          </span>
        </button>

        <div className="flex w-full items-center justify-between gap-2 text-xs">
          <button
            type="button"
            onClick={() => setVibrate(!vibrate)}
            className={`flex items-center gap-1 rounded-xl px-3 py-2 font-bold ${
              vibrate ? 'bg-[var(--accent-gold)] text-[#0F1D3A]' : 'bg-white/10'
            }`}
          >
            <Vibrate className="h-4 w-4" />
            <span>{lang === 'tr' ? 'Titreşim' : 'Vibrate'}</span>
          </button>
          <div className="rounded-xl bg-white/10 px-3 py-2 font-bold">
            {lang === 'tr' ? 'Toplam' : 'Total'}: {totalAllTime}
          </div>
          <button
            type="button"
            onClick={() => {
              setCount(0);
              setStageIdx(0);
              setEsmaIdx(0);
            }}
            className="flex items-center gap-1 rounded-xl bg-white/10 px-3 py-2 font-bold"
          >
            <RotateCcw className="h-4 w-4" />
            <span>{lang === 'tr' ? 'Sıfırla' : 'Reset'}</span>
          </button>
        </div>
      </section>
    </div>
  );
}
