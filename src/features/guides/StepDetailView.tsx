import React from 'react';
import { Heart, CheckCircle2, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { filterStepsByPreferences, type FlowId } from '../../data/guides';
import { getSpecialStateGuideBanner } from '../../data/specialStateNotes';
import { RulingBadge } from '../../components/RulingBadge';
import { StepIllustration } from '../../components/StepIllustration';
import { AudioBar } from '../../components/AudioBar';

export function StepDetailView({ flowId, stepId }: { flowId: FlowId; stepId: string }) {
  const {
    settings,
    navigate,
    isFavorite,
    toggleFavorite,
    completedSteps,
    toggleStepComplete,
    setLastProgress,
    setIsInIhram,
  } = useApp();
  const { lang, t } = useTranslation();

  const steps = filterStepsByPreferences(
    flowId,
    settings.madhhab,
    settings.gender,
    settings.femaleSpecialMode,
    settings.showSunnahNafl
  );
  const currentIndex = Math.max(0, steps.findIndex((s) => s.id === stepId));
  const step = steps[currentIndex] ?? steps[0];

  const prevStep = currentIndex > 0 ? steps[currentIndex - 1] : null;
  const nextStep = currentIndex < steps.length - 1 ? steps[currentIndex + 1] : null;

  const title = lang === 'tr' ? step.titleTr : step.titleEn;
  const summary = lang === 'tr' ? step.summaryTr : step.summaryEn;
  const details = lang === 'tr' ? step.detailsTr : step.detailsEn;
  const fav = isFavorite(step.id);
  const done = Boolean(completedSteps[step.id]);

  const narrationText = `${title}. ${summary} ${details.join(' ')}`;

  const goTo = (target: typeof step) => {
    setLastProgress({
      flowId,
      stepId: target.id,
      stepTitle: lang === 'tr' ? target.titleTr : target.titleEn,
    });
    navigate('guide_detail', { flowId, stepId: target.id });
  };

  return (
    <div className="space-y-4">
      <StepIllustration kind={step.illustration} />

      <div className="flex items-start justify-between gap-2">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
            <RulingBadge ruling={step.rulingByMadhhab[settings.madhhab]} lang={lang} />
            <span className="rounded-full bg-[var(--accent-gold-soft)] px-2.5 py-0.5 text-[10px] font-bold">
              {lang === 'tr' ? step.locationTagTr : step.locationTagEn}
            </span>
          </div>
          <h2 className="font-serif-title text-xl font-bold">{title}</h2>
        </div>
        <button
          type="button"
          onClick={() => toggleFavorite(step.id)}
          aria-label={t('favorites')}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)]"
        >
          <Heart className={`h-5 w-5 ${fav ? 'fill-[var(--danger)] text-[var(--danger)]' : ''}`} />
        </button>
      </div>

      {/* Audio Narration Bar */}
      <AudioBar
        label={t('listenStep')}
        text={narrationText}
        speechLang={lang === 'tr' ? 'tr-TR' : 'en-US'}
      />

      {/* Summary & Details */}
      <section className="refik-card space-y-2.5 p-4">
        <p className="text-sm font-bold text-[var(--accent-gold-text)]">{summary}</p>
        <ul className="list-disc space-y-1.5 pl-4 text-sm leading-relaxed">
          {details.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>

        {settings.gender === 'male' && step.maleNoteTr && (
          <div className="rounded-xl bg-[var(--bg-elevated)] p-3 text-xs">
            <strong>{lang === 'tr' ? 'Erkeklere Özel Not:' : 'Note for Men:'}</strong>{' '}
            {step.maleNoteTr}
          </div>
        )}
        {settings.gender === 'female' && step.femaleNoteTr && (
          <div className="rounded-xl bg-[var(--bg-elevated)] p-3 text-xs">
            <strong>{lang === 'tr' ? 'Kadınlara Özel Not:' : 'Note for Women:'}</strong>{' '}
            {step.femaleNoteTr}
          </div>
        )}
        {settings.gender === 'female' && settings.femaleSpecialMode && (
          <div className="rounded-xl border border-[var(--badge-farz)] bg-[var(--badge-farz)]/10 p-3 text-xs">
            <strong>{lang === 'tr' ? 'Özel Hâl Hükmü:' : 'Special State Ruling:'}</strong>{' '}
            {step.femaleSpecialNoteTr
              ? lang === 'tr'
                ? step.femaleSpecialNoteTr
                : step.femaleSpecialNoteEn ?? step.femaleSpecialNoteTr
              : getSpecialStateGuideBanner(settings.madhhab, lang)}
          </div>
        )}
        {step.madhhabDiffTr?.[settings.madhhab] && (
          <div className="rounded-xl bg-[var(--accent-gold-soft)] p-3 text-xs">
            <strong>{settings.madhhab.toUpperCase()}:</strong>{' '}
            {step.madhhabDiffTr[settings.madhhab]}
          </div>
        )}

        <p className="pt-1 text-[11px] text-[var(--text-secondary)]">
          {t('source')}: {step.source}
        </p>
      </section>

      {/* Step Specific Action Shortcuts */}
      {step.illustration === 'ihram' && (
        <button
          type="button"
          onClick={() => setIsInIhram(true)}
          className="refik-gold-btn w-full py-3 text-sm"
        >
          {lang === 'tr' ? 'İhrama Girdim (İhram Modunu Aç)' : 'I Entered Ihram (Enable Ihram Banner)'}
        </button>
      )}
      {step.illustration === 'shave' && (
        <button
          type="button"
          onClick={() => setIsInIhram(false)}
          className="refik-gold-btn w-full py-3 text-sm"
        >
          {lang === 'tr' ? 'Tıraş Oldum · İhramdan Çıktım' : 'Completed Trimming · Exit Ihram'}
        </button>
      )}
      {(step.illustration === 'tawaf' || step.illustration === 'say') && (
        <button
          type="button"
          onClick={() =>
            navigate('tawaf', { mode: step.illustration === 'say' ? 'say' : 'umrah_tawaf' })
          }
          className="refik-gold-btn flex w-full items-center justify-center gap-2 py-3 text-sm"
        >
          <RotateCcw className="h-4 w-4" />
          <span>
            {step.illustration === 'say'
              ? lang === 'tr'
                ? 'Sa’y Sayacını Aç'
                : 'Open Sa’y Counter'
              : lang === 'tr'
              ? 'GPS Tavaf Sayacını Aç'
              : 'Open GPS Tawaf Counter'}
          </span>
        </button>
      )}

      {/* Step Dua */}
      {step.dua && (
        <section className="refik-navy-card space-y-2.5 p-4">
          <h3 className="font-serif-title text-base font-bold text-[var(--accent-gold)]">
            {lang === 'tr' ? step.dua.titleTr : step.dua.titleEn}
          </h3>
          <p className="arabic-text text-xl text-[#F7F3EA]">{step.dua.arabic}</p>
          <AudioBar
            label={t('listenArabic')}
            text={step.dua.arabic}
            speechLang="ar-SA"
            embeddedAudioId={step.dua.embeddedAudioId}
          />
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
              {t('pronunciation')}
            </p>
            <p className="mt-0.5 text-xs italic opacity-90">
              {lang === 'tr' ? step.dua.trPronunciation : step.dua.enPronunciation}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--accent-gold)]">
              {t('meaning')}
            </p>
            <p className="mt-0.5 text-xs leading-relaxed">
              {lang === 'tr' ? step.dua.trMeaning : step.dua.enMeaning}
            </p>
          </div>
          <AudioBar
            label={t('listenMeaning')}
            text={lang === 'tr' ? step.dua.trMeaning : step.dua.enMeaning}
            speechLang={lang === 'tr' ? 'tr-TR' : 'en-US'}
          />
        </section>
      )}

      {/* Mark Complete & Prev/Next */}
      <button
        type="button"
        onClick={() => toggleStepComplete(step.id)}
        className={`flex w-full items-center justify-center gap-2 rounded-2xl border py-3 text-sm font-bold ${
          done
            ? 'border-[var(--success)] bg-[var(--success)]/15 text-[var(--success)]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-card)]'
        }`}
      >
        <CheckCircle2 className="h-4 w-4" />
        <span>
          {done
            ? lang === 'tr'
              ? 'Bu Adım Tamamlandı'
              : 'Step Completed'
            : lang === 'tr'
            ? 'Bu Adımı Tamamlandı İşaretle'
            : 'Mark Step Completed'}
        </span>
      </button>

      <div className="flex items-center justify-between gap-2 pt-1">
        <button
          type="button"
          disabled={!prevStep}
          onClick={() => prevStep && goTo(prevStep)}
          className="refik-card flex flex-1 items-center justify-center gap-1 py-3 text-xs font-bold disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t('previous')}</span>
        </button>
        <span className="px-2 text-xs font-bold text-[var(--text-secondary)]">
          {currentIndex + 1} / {steps.length}
        </span>
        <button
          type="button"
          disabled={!nextStep}
          onClick={() => nextStep && goTo(nextStep)}
          className="refik-navy-btn flex flex-1 items-center justify-center gap-1 py-3 text-xs font-bold disabled:opacity-40"
        >
          <span>{t('next')}</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
