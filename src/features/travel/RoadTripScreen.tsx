import React, { useState } from 'react';
import { Car, ParkingCircle, ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from '../../i18n';
import { PARKING_LOTS, ROAD_TRIP_STAGES } from '../../data/roadTrip';

export function RoadTripScreen() {
  const { lang } = useTranslation();
  const [tab, setTab] = useState<'route' | 'parking'>('route');
  const [stageIdx, setStageIdx] = useState(0);
  const [parkCity, setParkCity] = useState<'mekke' | 'medine'>('mekke');

  const stage = ROAD_TRIP_STAGES[stageIdx];
  const lots = PARKING_LOTS.filter((p) => p.city === parkCity);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 rounded-2xl bg-[var(--bg-elevated)] p-1 text-xs font-bold">
        <button
          type="button"
          onClick={() => setTab('route')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 ${
            tab === 'route' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : ''
          }`}
        >
          <Car className="h-4 w-4" />
          <span>{lang === 'tr' ? '11 Aşamalı Rota' : '11-Stage Route'}</span>
        </button>
        <button
          type="button"
          onClick={() => setTab('parking')}
          className={`flex items-center justify-center gap-1.5 rounded-xl py-2 ${
            tab === 'parking' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : ''
          }`}
        >
          <ParkingCircle className="h-4 w-4" />
          <span>{lang === 'tr' ? 'Mekke / Medine Otopark' : 'Parking Lots'}</span>
        </button>
      </div>

      {tab === 'route' ? (
        <>
          <section className="refik-navy-card space-y-2.5 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-bold text-[var(--accent-gold)]">
                {stage.step} / {ROAD_TRIP_STAGES.length} · {stage.tag}
              </span>
              <span className="font-bold">+{stage.kmFromPrev} km</span>
            </div>
            <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
              {lang === 'tr' ? stage.titleTr : stage.titleEn}
            </h2>
            <p className="text-xs leading-relaxed opacity-90">{stage.detailTr}</p>
            <div className="rounded-xl bg-white/10 p-3 text-xs text-[var(--accent-gold)]">
              <strong>{lang === 'tr' ? 'Seyahat İpucu:' : 'Tip:'}</strong> {stage.tipTr}
            </div>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                disabled={stageIdx === 0}
                onClick={() => setStageIdx((i) => Math.max(0, i - 1))}
                className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-white/15 py-2 text-xs font-bold disabled:opacity-40"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{lang === 'tr' ? 'Önceki' : 'Prev'}</span>
              </button>
              <button
                type="button"
                disabled={stageIdx === ROAD_TRIP_STAGES.length - 1}
                onClick={() => setStageIdx((i) => Math.min(ROAD_TRIP_STAGES.length - 1, i + 1))}
                className="refik-gold-btn flex flex-1 items-center justify-center gap-1 py-2 text-xs disabled:opacity-40"
              >
                <span>{lang === 'tr' ? 'Sonraki Adım' : 'Next Stage'}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </section>

          <div className="space-y-1.5">
            {ROAD_TRIP_STAGES.map((st, i) => (
              <button
                key={st.step}
                type="button"
                onClick={() => setStageIdx(i)}
                className={`refik-card flex w-full items-center justify-between p-3 text-left text-xs ${
                  stageIdx === i ? 'border-2 border-[var(--accent-gold)]' : ''
                }`}
              >
                <span className="font-bold">
                  {st.step}. {lang === 'tr' ? st.titleTr : st.titleEn}
                </span>
                <span className="shrink-0 text-[10px] text-[var(--accent-gold)]">{st.tag}</span>
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={() => setParkCity('mekke')}
              className={`rounded-xl py-2 ${
                parkCity === 'mekke' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'refik-card'
              }`}
            >
              Mekke
            </button>
            <button
              type="button"
              onClick={() => setParkCity('medine')}
              className={`rounded-xl py-2 ${
                parkCity === 'medine' ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]' : 'refik-card'
              }`}
            >
              Medine
            </button>
          </div>
          <div className="space-y-2.5">
            {lots.map((lot) => (
              <div key={lot.id} className="refik-card space-y-1.5 p-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="rounded-full bg-[var(--bg-navy)] px-2 py-0.5 text-[10px] font-bold text-[var(--accent-gold)]">
                    {lot.free ? 'Ücretsiz' : 'Ücretli'}
                  </span>
                  {lot.caravanOk && (
                    <span className="rounded-full bg-[var(--success)]/15 px-2 py-0.5 text-[10px] font-bold text-[var(--success)]">
                      Karavan Uygun
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold">{lot.name}</h3>
                <p className="text-xs text-[var(--text-secondary)]">{lot.distanceNoteTr}</p>
                <p className="text-xs">{lot.shuttleNoteTr}</p>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
