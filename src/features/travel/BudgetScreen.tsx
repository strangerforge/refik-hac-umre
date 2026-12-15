import React, { useEffect, useMemo, useState } from 'react';
import { Plus, RefreshCw, RotateCcw, Trash2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useTranslation } from '../../i18n';
import { storage } from '../../services/storage';
import { calculateTripBudget, convertCurrency, type ExchangeRatesToTry } from '../../services/budget';
import type { CurrencyCode, ExpenseItem } from '../../types/app';

export function BudgetScreen() {
  const { settings, updateSettings, liveMetrics, metricsLoading, refreshMetrics } = useApp();
  const { lang } = useTranslation();

  useEffect(() => {
    if (liveMetrics.isOffline && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
      void refreshMetrics();
    }
  }, [liveMetrics.isOffline, refreshMetrics]);

  const [sarInput, setSarInput] = useState('100');
  const [travelers, setTravelers] = useState(2);
  const [targetCur, setTargetCur] = useState<CurrencyCode>('TRY');
  const [expenses, setExpenses] = useState<ExpenseItem[]>(() =>
    storage.get<ExpenseItem[]>('expenses', [])
  );
  const [expTitle, setExpTitle] = useState('');
  const [expAmount, setExpAmount] = useState('');
  const [expCurrency, setExpCurrency] = useState<CurrencyCode>('SAR');
  const [expCat, setExpCat] = useState<ExpenseItem['category']>('food');

  const isManualOverride = settings.manualSarRate > 0;
  const activeSarRate = isManualOverride ? settings.manualSarRate : liveMetrics.sarToTry;

  const rates: ExchangeRatesToTry = useMemo(
    () => ({
      TRY: 1,
      SAR: activeSarRate,
      USD: liveMetrics.usdToTry,
      EUR: liveMetrics.eurToTry,
    }),
    [activeSarRate, liveMetrics.usdToTry, liveMetrics.eurToTry]
  );

  const summary = useMemo(
    () => calculateTripBudget(expenses, travelers, targetCur, rates),
    [expenses, travelers, targetCur, rates]
  );

  const addExpense = () => {
    const val = Number(expAmount);
    if (!expTitle.trim() || Number.isNaN(val) || val <= 0) return;
    const next: ExpenseItem[] = [
      {
        id: `exp-${Date.now()}`,
        category: expCat,
        title: expTitle.trim(),
        amount: val,
        currency: expCurrency,
        date: new Date().toLocaleDateString('tr-TR'),
      },
      ...expenses,
    ];
    setExpenses(next);
    storage.set('expenses', next);
    setExpTitle('');
    setExpAmount('');
  };

  const removeExpense = (id: string) => {
    const next = expenses.filter((e) => e.id !== id);
    setExpenses(next);
    storage.set('expenses', next);
  };

  const quickTry = convertCurrency(Number(sarInput) || 0, 'SAR', 'TRY', rates);

  return (
    <div className="space-y-4">
      {/* Quick Live/Offline SAR -> TRY Converter */}
      <section className="refik-navy-card space-y-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-title text-base font-bold text-[var(--accent-gold)]">
              {lang === 'tr' ? 'Hızlı Riyal (SAR) → TL Çevirici' : 'Quick SAR → TRY Converter'}
            </h2>
            <p className="text-[10px] opacity-80">
              {isManualOverride
                ? lang === 'tr'
                  ? 'Elle girilen kur aktif'
                  : 'Manual override active'
                : liveMetrics.isOffline
                ? lang === 'tr'
                  ? `Son kayıtlı kur (${liveMetrics.updatedAt})`
                  : `Last cached rate (${liveMetrics.updatedAt})`
                : lang === 'tr'
                ? `Canlı kur · Güncellendi: ${liveMetrics.updatedAt}`
                : `Live rate · Updated: ${liveMetrics.updatedAt}`}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {isManualOverride && (
              <button
                type="button"
                onClick={() => {
                  updateSettings({ manualSarRate: 0 });
                  void refreshMetrics();
                }}
                className="flex items-center gap-1 rounded-full bg-white/15 px-2 py-1 text-[10px] font-bold text-[var(--accent-gold)]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{lang === 'tr' ? 'Canlı Kur' : 'Live'}</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => void refreshMetrics()}
              aria-label={lang === 'tr' ? 'Kuru yenile' : 'Refresh rate'}
              className="flex items-center gap-1 rounded-full bg-white/10 px-2 py-1 text-[10px] font-bold text-[var(--accent-gold)]"
            >
              <RefreshCw className={`h-3 w-3 ${metricsLoading ? 'animate-spin' : ''}`} />
              <span>{lang === 'tr' ? 'Yenile' : 'Refresh'}</span>
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between text-[11px]">
          <span className="opacity-80">
            1 USD = {liveMetrics.usdToTry.toFixed(2)} TL · 1 EUR = {liveMetrics.eurToTry.toFixed(2)} TL
          </span>
          <label className="flex items-center gap-1">
            <span>1 SAR =</span>
            <input
              type="number"
              step="0.01"
              value={rates.SAR}
              onChange={(e) => {
                const v = Number(e.target.value);
                updateSettings({ manualSarRate: v > 0 ? v : 0 });
              }}
              className="w-16 rounded bg-white/15 px-1.5 py-0.5 text-center font-bold text-[var(--accent-gold)]"
            />
            <span>TL</span>
          </label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="number"
            value={sarInput}
            onChange={(e) => setSarInput(e.target.value)}
            className="w-1/2 rounded-xl bg-white/10 px-3 py-2 text-lg font-bold outline-none"
          />
          <span className="text-sm font-bold text-[var(--accent-gold)]">SAR =</span>
          <span className="text-xl font-extrabold">{quickTry.toLocaleString('tr-TR')} TL</span>
        </div>
      </section>

      {/* Multi-Currency Budget Summary */}
      <section className="refik-card space-y-3 p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold">
            {lang === 'tr' ? 'Çoklu Para Birimli Bütçe Planlayıcı' : 'Multi-Currency Budget Planner'}
          </h3>
          <select
            value={targetCur}
            onChange={(e) => setTargetCur(e.target.value as CurrencyCode)}
            className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-1 text-xs font-bold"
          >
            <option value="TRY">TRY</option>
            <option value="SAR">SAR</option>
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
          </select>
        </div>

        <div className="flex items-center justify-between text-xs">
          <span>{lang === 'tr' ? 'Yolcu Sayısı' : 'Travelers'}</span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTravelers((n) => Math.max(1, n - 1))}
              className="h-7 w-7 rounded-full bg-[var(--bg-elevated)] font-bold"
            >
              -
            </button>
            <span className="font-bold">{travelers}</span>
            <button
              type="button"
              onClick={() => setTravelers((n) => n + 1)}
              className="h-7 w-7 rounded-full bg-[var(--bg-elevated)] font-bold"
            >
              +
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl bg-[var(--bg-elevated)] p-2">
            <p className="text-[10px] text-[var(--text-secondary)]">
              {lang === 'tr' ? 'Toplam' : 'Total'}
            </p>
            <p className="font-extrabold">
              {summary.total.toLocaleString('tr-TR')} {targetCur}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--bg-navy)] p-2 text-[var(--text-on-navy)]">
            <p className="text-[10px] opacity-75">{lang === 'tr' ? 'Kişi Başı' : 'Per Person'}</p>
            <p className="font-extrabold text-[var(--accent-gold)]">
              {summary.perPerson.toLocaleString('tr-TR')} {targetCur}
            </p>
          </div>
          <div className="rounded-xl bg-[var(--bg-elevated)] p-2">
            <p className="text-[10px] text-[var(--text-secondary)]">
              {lang === 'tr' ? 'Resmî Harç' : 'Official'}
            </p>
            <p className="font-extrabold">
              {summary.officialFees.toLocaleString('tr-TR')} {targetCur}
            </p>
          </div>
        </div>

        {/* Add Expense Form */}
        <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
          <input
            type="text"
            value={expTitle}
            onChange={(e) => setExpTitle(e.target.value)}
            placeholder={lang === 'tr' ? 'Harcama (Taksi, Vize, Otel...)' : 'Expense title'}
            className="col-span-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 outline-none"
          />
          <input
            type="number"
            value={expAmount}
            onChange={(e) => setExpAmount(e.target.value)}
            placeholder={lang === 'tr' ? 'Tutar' : 'Amount'}
            className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 outline-none"
          />
          <div className="flex gap-1">
            <select
              value={expCurrency}
              onChange={(e) => setExpCurrency(e.target.value as CurrencyCode)}
              className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-2 font-bold"
            >
              <option value="SAR">SAR</option>
              <option value="TRY">TRY</option>
              <option value="USD">USD</option>
              <option value="EUR">EUR</option>
            </select>
            <select
              value={expCat}
              onChange={(e) => setExpCat(e.target.value as ExpenseItem['category'])}
              className="flex-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] px-2 py-2"
            >
              <option value="official">{lang === 'tr' ? 'Resmî' : 'Official'}</option>
              <option value="hotel">{lang === 'tr' ? 'Otel' : 'Hotel'}</option>
              <option value="transport">{lang === 'tr' ? 'Yol' : 'Transit'}</option>
              <option value="food">{lang === 'tr' ? 'Yemek' : 'Food'}</option>
              <option value="gifts">{lang === 'tr' ? 'Hediye' : 'Gifts'}</option>
              <option value="other">{lang === 'tr' ? 'Diğer' : 'Other'}</option>
            </select>
          </div>
          <button
            type="button"
            onClick={addExpense}
            className="refik-gold-btn col-span-2 flex items-center justify-center gap-1.5 py-2.5 text-xs"
          >
            <Plus className="h-4 w-4" />
            <span>{lang === 'tr' ? 'Harcama Ekle' : 'Add Expense'}</span>
          </button>
        </div>
      </section>

      <div className="space-y-1.5">
        {expenses.map((e) => (
          <div key={e.id} className="refik-card flex items-center justify-between p-3 text-xs">
            <div>
              <p className="font-bold">{e.title}</p>
              <p className="text-[10px] text-[var(--text-secondary)]">
                {e.date} · {e.category}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[var(--accent-gold)]">
                {e.amount} {e.currency}
              </span>
              <button
                type="button"
                onClick={() => removeExpense(e.id)}
                className="text-[var(--danger)]"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
