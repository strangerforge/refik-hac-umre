import React, { useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ChevronRight,
  BookOpen,
  Scale,
  HelpCircle,
  ShieldAlert,
  Award,
  Milestone,
  BookA,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { filterStepsByPreferences, WORSHIP_FLOWS, type FlowId } from '../../data/guides';
import { getSpecialStateGuideBanner } from '../../data/specialStateNotes';
import { RulingBadge } from '../../components/RulingBadge';
import type { Madhhab } from '../../types/app';

const MADHHABS: Array<{ id: Madhhab; label: string }> = [
  { id: 'hanefi', label: 'Hanefî' },
  { id: 'safii', label: 'Şafiî' },
  { id: 'maliki', label: 'Malikî' },
  { id: 'hanbeli', label: 'Hanbelî' },
];

export function GuidesScreen() {
  const {
    settings,
    updateSettings,
    navigate,
    completedSteps,
    toggleStepComplete,
    setLastProgress,
  } = useApp();
  const { lang, t } = useTranslation();
  const [selectedFlow, setSelectedFlow] = useState<FlowId>('umre');

  const steps = filterStepsByPreferences(
    selectedFlow,
    settings.madhhab,
    settings.gender,
    settings.femaleSpecialMode,
    settings.showSunnahNafl
  );
  const flowObj = WORSHIP_FLOWS.find((f) => f.id === selectedFlow) ?? WORSHIP_FLOWS[0];

  return (
    <div className="space-y-4">
      {/* Madhhab, Gender & Sunnah/Nafl Controls */}
      <section className="refik-card space-y-3 p-3.5">
        <div className="flex flex-wrap gap-1.5">
          {MADHHABS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => updateSettings({ madhhab: m.id })}
              className={`rounded-full px-3 py-1 text-xs font-bold ${
                settings.madhhab === m.id
                  ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)]'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-primary)]'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => updateSettings({ gender: 'male', femaleSpecialMode: false })}
              className={`rounded-full px-3 py-1 font-semibold ${
                settings.gender === 'male'
                  ? 'bg-[var(--accent-gold)] text-[#0F1D3A]'
                  : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {t('male')}
            </button>
            <button
              type="button"
              onClick={() => updateSettings({ gender: 'female' })}
              className={`rounded-full px-3 py-1 font-semibold ${
                settings.gender === 'female'
                  ? 'bg-[var(--accent-gold)] text-[#0F1D3A]'
                  : 'bg-[var(--bg-elevated)]'
              }`}
            >
              {t('female')}
            </button>
            {settings.gender === 'female' && (
              <button
                type="button"
                onClick={() =>
                  updateSettings({ femaleSpecialMode: !settings.femaleSpecialMode })
                }
                className={`rounded-full px-3 py-1 font-semibold ${
                  settings.femaleSpecialMode
                    ? 'bg-[var(--badge-farz)] text-white'
                    : 'bg-[var(--bg-elevated)]'
                }`}
              >
                {lang === 'tr' ? 'Özel Hâl Modu' : 'Special State'}
              </button>
            )}
          </div>

          <label className="flex cursor-pointer items-center gap-1.5 font-semibold">
            <input
              type="checkbox"
              checked={settings.showSunnahNafl}
              onChange={(e) => updateSettings({ showSunnahNafl: e.target.checked })}
              className="accent-[var(--accent-gold)]"
            />
            <span>{t('showSunnahNafl')}</span>
          </label>
        </div>
      </section>

      {/* Cross-screen Special State Mode Diyanet/Madhhab Banner */}
      {settings.gender === 'female' && settings.femaleSpecialMode && (
        <section
          role="note"
          className="refik-card border-[var(--badge-farz)] bg-[var(--badge-farz)]/10 p-3 text-xs leading-relaxed"
        >
          <p className="font-bold text-[var(--badge-farz)]">
            {lang === 'tr' ? 'Kadınlara Özel Hâl Rehberliği' : 'Women’s Special State Guidance'}
          </p>
          <p className="mt-1">{getSpecialStateGuideBanner(settings.madhhab, lang)}</p>
        </section>
      )}

      {/* 5 Worship Flow Selector (no noisy scrollbar) */}
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1">
        {WORSHIP_FLOWS.map((flow) => (
          <button
            key={flow.id}
            type="button"
            onClick={() => setSelectedFlow(flow.id)}
            className={`shrink-0 rounded-2xl px-3.5 py-2 text-left text-xs font-bold transition ${
              selectedFlow === flow.id
                ? 'bg-[var(--bg-navy)] text-[var(--accent-gold)] shadow'
                : 'border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]'
            }`}
          >
            <p>{lang === 'tr' ? flow.titleTr : flow.titleEn}</p>
            <p className="text-xs opacity-75">
              {lang === 'tr' ? flow.badgeTr : flow.badgeEn}
            </p>
          </button>
        ))}
      </div>

      {/* Active Flow Header with Bespoke Cover */}
      <section className="refik-navy-card overflow-hidden p-0">
        <div className="relative h-28 w-full overflow-hidden">
          <img
            src={
              selectedFlow === 'medine'
                ? '/images/medina-nabawi.jpg'
                : selectedFlow === 'umre'
                ? '/images/kaaba-haram.jpg'
                : '/images/arafat-mina.jpg'
            }
            alt={lang === 'tr' ? flowObj.titleTr : flowObj.titleEn}
            className="h-full w-full object-cover object-center opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0F1D3A] via-[#0F1D3A]/60 to-transparent" />
          <div className="absolute inset-x-4 bottom-2.5">
            <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
              {lang === 'tr' ? flowObj.titleTr : flowObj.titleEn}
            </h2>
          </div>
        </div>
        <div className="p-4 pt-2.5">
          <p className="text-xs leading-relaxed opacity-90">
            {lang === 'tr' ? flowObj.descTr : flowObj.descEn}
          </p>
          <p className="mt-2 text-xs font-medium text-[var(--accent-gold)]">
            {lang === 'tr'
              ? 'Zaten ihramdaysanız veya Mekke’deyseniz, başlamak istediğiniz adıma doğrudan dokunun.'
              : 'Already in Ihram or in Mecca? Tap any step directly to start there.'}
          </p>
        </div>
      </section>

      {/* Step Cards */}
      <div className="space-y-2.5">
        {steps.map((step, idx) => {
          const done = Boolean(completedSteps[step.id]);
          const title = lang === 'tr' ? step.titleTr : step.titleEn;
          const subtitle = lang === 'tr' ? step.subtitleTr : step.subtitleEn;
          return (
            <div key={step.id} className="refik-card flex items-center gap-2.5 p-3">
              <button
                type="button"
                onClick={() => toggleStepComplete(step.id)}
                aria-label={`${title} tamamlandı`}
                className="shrink-0 text-[var(--accent-gold)]"
              >
                {done ? (
                  <CheckCircle2 className="h-6 w-6 text-[var(--success)]" />
                ) : (
                  <Circle className="h-6 w-6 text-[var(--border-subtle)]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setLastProgress({ flowId: selectedFlow, stepId: step.id, stepTitle: title });
                  navigate('guide_detail', { flowId: selectedFlow, stepId: step.id });
                }}
                className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
              >
                <div className="min-w-0">
                  <div className="mb-1 flex flex-wrap items-center gap-1.5">
                    <span className="text-[11px] font-bold text-[var(--text-secondary)]">
                      {idx + 1}. {lang === 'tr' ? 'Adım' : 'Step'}
                    </span>
                    <RulingBadge ruling={step.rulingByMadhhab[settings.madhhab]} lang={lang} />
                    <span className="rounded-full bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px]">
                      {lang === 'tr' ? step.locationTagTr : step.locationTagEn}
                    </span>
                  </div>
                  <p className="truncate text-sm font-bold">{title}</p>
                  <p className="line-clamp-2 text-xs text-[var(--text-secondary)]">{subtitle}</p>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
              </button>
            </div>
          );
        })}
      </div>

      {/* Reference Library Grid */}
      <section className="pt-2">
        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--accent-gold)]">
          {lang === 'tr' ? 'Diyanet Kaynaklı Bilgi Kütüphanesi' : 'Fiqh Reference Library'}
        </h3>
        <div className="grid grid-cols-2 gap-2.5">
          {[
            { route: 'ihram_checker' as const, tr: 'İhramım Bozuldu mu?', en: 'Ihram Penalty Check', icon: ShieldAlert },
            { route: 'ilmihal' as const, tr: 'Diyanet Hac İlmihali', en: 'Diyanet Ilmihal', icon: Scale },
            { route: 'faq' as const, tr: 'Sıkça Sorulanlar', en: 'Fiqh FAQ', icon: HelpCircle },
            { route: 'glossary' as const, tr: '90+ Terimler Sözlüğü', en: '90+ Glossary', icon: BookA },
            { route: 'kurban' as const, tr: 'Kurban Hükümleri', en: 'Qurbani Rules', icon: Award },
            { route: 'mikat' as const, tr: 'Mikat Mahalleri', en: 'Miqat Stations', icon: Milestone },
            { route: 'post_umrah' as const, tr: 'Umre Sonrası Rehberi', en: 'Post-Umrah Guide', icon: Sparkles },
            { route: 'tawaf' as const, tr: 'GPS Tavaf / Sa’y Sayacı', en: 'GPS Tawaf Counter', icon: BookOpen },
          ].map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.route}
                type="button"
                onClick={() => navigate(card.route)}
                className="refik-card flex items-center gap-2.5 p-3 text-left"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-navy)] text-[var(--accent-gold)]">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="text-xs font-bold leading-snug">
                  {lang === 'tr' ? card.tr : card.en}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
