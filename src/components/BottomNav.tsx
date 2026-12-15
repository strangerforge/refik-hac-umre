import React from 'react';
import { Home, BookOpen, LayoutGrid, HeartHandshake, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../i18n';
import type { AppRoute } from '../types/app';

export function BottomNav() {
  const { routeState, navigate, allMenuOpen, setAllMenuOpen } = useApp();
  const { t } = useTranslation();

  const isActive = (routes: AppRoute[]) => !allMenuOpen && routes.includes(routeState.route);

  const navBtnClass = (active: boolean) =>
    `flex min-h-[48px] flex-col items-center justify-center gap-0.5 py-1.5 text-xs leading-none transition-colors ${
      active
        ? 'font-bold text-[var(--accent-gold-text)]'
        : 'font-medium text-[var(--text-secondary)]'
    }`;

  return (
    <nav
      aria-label="Ana navigasyon"
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--border-subtle)] bg-[var(--bg-card)]/95 shadow-[0_-4px_18px_-8px_rgba(15,29,58,0.12)] backdrop-blur safe-bottom"
    >
      <div className="mx-auto grid max-w-lg grid-cols-5 items-center px-1.5 py-1">
        <button
          type="button"
          onClick={() => navigate('home')}
          className={navBtnClass(isActive(['home']))}
        >
          <Home className="h-5 w-5" />
          <span>{t('navHome')}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('guides')}
          className={navBtnClass(
            isActive([
              'guides',
              'guide_detail',
              'ilmihal',
              'faq',
              'ihram_checker',
              'kurban',
              'mikat',
              'glossary',
              'post_umrah',
            ])
          )}
        >
          <BookOpen className="h-5 w-5" />
          <span>{t('navGuides')}</span>
        </button>

        <button
          type="button"
          onClick={() => setAllMenuOpen(!allMenuOpen)}
          aria-label={t('navMenu')}
          className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 py-0.5"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[var(--accent-gold)]/55 bg-[var(--bg-navy)] text-[var(--accent-gold)] shadow-md transition-transform active:scale-95">
            <LayoutGrid className="h-5 w-5" />
          </span>
          <span className="text-xs font-bold leading-none text-[var(--accent-gold-text)]">
            {t('navMenu')}
          </span>
        </button>

        <button
          type="button"
          onClick={() => navigate('duas')}
          className={navBtnClass(isActive(['duas', 'quran', 'esma', 'zikirmatik']))}
        >
          <HeartHandshake className="h-5 w-5" />
          <span>{t('navDuas')}</span>
        </button>

        <button
          type="button"
          onClick={() => navigate('map')}
          className={navBtnClass(
            isActive(['map', 'siyer_detail', 'hotel_finder', 'spot_recorder'])
          )}
        >
          <MapPin className="h-5 w-5" />
          <span>{t('navMap')}</span>
        </button>
      </div>
    </nav>
  );
}
