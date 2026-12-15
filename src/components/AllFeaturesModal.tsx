import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Search,
  Compass,
  RotateCcw,
  History,
  Clock,
  BookOpen,
  BookMarked,
  Sparkles,
  Fingerprint,
  NotebookPen,
  Map,
  Navigation,
  Camera,
  ThermometerSun,
  CheckSquare,
  CalendarRange,
  FolderLock,
  Wallet,
  Car,
  Link2,
  Languages,
  Bot,
  Users,
  Wifi,
  Settings,
  ShieldAlert,
  Scale,
  HelpCircle,
  BookA,
  Award,
  Milestone,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useTranslation } from '../i18n';
import type { AppRoute } from '../types/app';

interface MenuItem {
  route: AppRoute;
  params?: Record<string, string>;
  labelTr: string;
  labelEn: string;
  icon: React.ComponentType<{ className?: string }>;
}

export function AllFeaturesModal() {
  const { allMenuOpen, setAllMenuOpen, navigate } = useApp();
  const { lang, t } = useTranslation();
  const [filterQuery, setFilterQuery] = useState('');

  // Prevent background double scrollbar & support Esc dismiss
  useEffect(() => {
    if (!allMenuOpen) {
      setFilterQuery('');
      return;
    }
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAllMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [allMenuOpen, setAllMenuOpen]);

  const groups: Array<{ title: string; items: MenuItem[] }> = useMemo(
    () => [
      {
        title: t('catWorship'),
        items: [
          { route: 'tawaf', labelTr: 'GPS Tavaf & Sa’y Sayacı', labelEn: 'GPS Tawaf & Sa’y Counter', icon: RotateCcw },
          { route: 'tawaf', params: { mode: 'nafile_tawaf' }, labelTr: 'Sadece Nafile Tavaf', labelEn: 'Nafl Tawaf Only', icon: RotateCcw },
          { route: 'guides', labelTr: '5 Adım Adım İbadet Rehberi', labelEn: '5 Step-by-Step Guides', icon: BookOpen },
          { route: 'history', labelTr: 'Yolculuk Geçmişim & PDF', labelEn: 'Journey History & PDF', icon: History },
          { route: 'prayer_times', labelTr: 'Namaz Vakitleri & Alarm', labelEn: 'Prayer Times & Alarms', icon: Clock },
          { route: 'qibla', labelTr: 'İnternetsiz Kıble Pusulası', labelEn: 'Offline Qibla Compass', icon: Compass },
          { route: 'ihram_checker', labelTr: 'İhramım Bozuldu mu?', labelEn: 'Ihram Penalty Checker', icon: ShieldAlert },
          { route: 'ilmihal', labelTr: 'Diyanet Hac İlmihali', labelEn: 'Diyanet Fiqh Guide', icon: Scale },
          { route: 'faq', labelTr: 'Sıkça Sorulanlar (DİYK)', labelEn: 'Fiqh FAQ', icon: HelpCircle },
          { route: 'glossary', labelTr: '90+ Terimler Sözlüğü', labelEn: '90+ Terms Glossary', icon: BookA },
          { route: 'kurban', labelTr: 'Kurban (Hedy/Ceza) Hükümleri', labelEn: 'Qurbani / Hady Rules', icon: Award },
          { route: 'mikat', labelTr: 'Mikat Mahalleri Rehberi', labelEn: 'Miqat Guide', icon: Milestone },
          { route: 'post_umrah', labelTr: 'Umre Sonrası Rehberi', labelEn: 'Post-Umrah Guide', icon: Sparkles },
        ],
      },
      {
        title: t('catDuasQuran'),
        items: [
          { route: 'duas', labelTr: '194+ Umre & Hac Duaları', labelEn: '194+ Umrah & Hajj Duas', icon: BookMarked },
          { route: 'quran', labelTr: 'Tam Kur’an-ı Kerim', labelEn: 'Full Offline Quran', icon: BookOpen },
          { route: 'esma', labelTr: 'Esmâ-ül Hüsnâ (99 İsim)', labelEn: 'Asma-ul Husna (99 Names)', icon: Sparkles },
          { route: 'zikirmatik', labelTr: 'Zikirmatik & 33’lü Tesbihat', labelEn: 'Zikirmatik & Tasbih', icon: Fingerprint },
          { route: 'notebooks', labelTr: 'Dua Defteri, Selam & Günlük', labelEn: 'Dua Book, Selam & Journal', icon: NotebookPen },
        ],
      },
      {
        title: t('catMapField'),
        items: [
          { route: 'map', labelTr: 'Mekke/Medine & 47 Siyer Haritası', labelEn: 'Mecca/Medina & 47 Siyer Map', icon: Map },
          { route: 'hotel_finder', labelTr: 'Beni Otele Götür', labelEn: 'Take Me to Hotel', icon: Navigation },
          { route: 'spot_recorder', labelTr: 'Kapı, Otel & Dolap Kaydedici', labelEn: 'Gate & Locker Recorder', icon: Camera },
          { route: 'calm_hours', labelTr: 'Sakin Saatler & Su Hatırlatıcı', labelEn: 'Calm Hours & Hydration', icon: ThermometerSun },
        ],
      },
      {
        title: t('catTravelPersonal'),
        items: [
          { route: 'checklists', labelTr: 'Hazırlık & Otel Çıkış Listeleri', labelEn: 'Prep & Hotel Exit Lists', icon: CheckSquare },
          { route: 'planner', labelTr: 'Seyahat Planlayıcı & Ravza', labelEn: 'Trip Planner & Rawdah', icon: CalendarRange },
          { route: 'vault', labelTr: 'Çevrimdışı Belge Kasası', labelEn: 'Offline Document Vault', icon: FolderLock },
          { route: 'budget', labelTr: 'Çoklu Kur & Bütçe Planlayıcı', labelEn: 'Multi-Currency Budget', icon: Wallet },
          { route: 'road_trip', labelTr: 'Karayolu Umre & Otoparklar', labelEn: 'Road-Trip & Parking Guide', icon: Car },
          { route: 'official_links', labelTr: 'Faydalı Resmî Bağlantılar', labelEn: 'Official Links', icon: Link2 },
        ],
      },
      {
        title: t('catAssistSettings'),
        items: [
          { route: 'sos', labelTr: 'SOS / Kayboldum & 3 Dilli Kart', labelEn: 'SOS / Lost & 3-Lang Card', icon: ShieldAlert },
          { route: 'phrases', labelTr: 'Arapça Konuşma Kartları & Çeviri', labelEn: 'Arabic Phrases & Translate', icon: Languages },
          { route: 'assistant', labelTr: 'Soru-Cevap Asistanı', labelEn: 'Q&A Assistant', icon: Bot },
          { route: 'family', labelTr: 'Aile Kodu, Kafile & Hedefler', labelEn: 'Family Code & Group Goals', icon: Users },
          { route: 'esim', labelTr: 'Suudi Arabistan eSIM Rehberi', labelEn: 'Saudi eSIM Guide', icon: Wifi },
          { route: 'settings', labelTr: 'Ayarlar (Dil, Tema, Mezhep)', labelEn: 'Settings (Lang, Theme, Fiqh)', icon: Settings },
        ],
      },
    ],
    [t]
  );

  const filteredGroups = useMemo(() => {
    const q = filterQuery.trim().toLocaleLowerCase('tr-TR');
    if (!q) return groups;
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((it) =>
          `${it.labelTr} ${it.labelEn}`.toLocaleLowerCase('tr-TR').includes(q)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, filterQuery]);

  if (!allMenuOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t('allFeaturesTitle')}
      className="refik-sheet-in fixed inset-0 z-50 flex flex-col bg-[var(--bg-page)]"
    >
      <div className="border-b border-[var(--navy-border)] bg-[var(--bg-navy)] px-4 py-3 text-[var(--text-on-navy)] safe-top">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
          <div>
            <h2 className="font-serif-title text-lg font-bold text-[var(--accent-gold)]">
              {t('allFeaturesTitle')}
            </h2>
            <p className="text-xs opacity-80">{t('allFeaturesSubtitle')}</p>
          </div>
          <button
            type="button"
            onClick={() => setAllMenuOpen(false)}
            aria-label={t('close')}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors active:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-auto mt-2.5 flex max-w-lg items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-3 py-2">
          <Search className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" />
          <input
            type="search"
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            placeholder={
              lang === 'tr'
                ? 'Özellik ara... (tavaf, otel, kur, kurban...)'
                : 'Filter features... (tawaf, hotel, budget...)'
            }
            className="w-full bg-transparent text-xs text-white placeholder:text-white/65 outline-none"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4 pb-10">
        <div className="mx-auto max-w-lg space-y-5">
          {filteredGroups.length === 0 ? (
            <p className="py-8 text-center text-sm text-[var(--text-secondary)]">
              {t('noResults')}
            </p>
          ) : (
            filteredGroups.map((group) => (
              <section key={group.title}>
                <h3 className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[var(--accent-gold-text)]">
                  {group.title}
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const label = lang === 'tr' ? item.labelTr : item.labelEn;
                    return (
                      <button
                        key={`${item.route}-${item.labelTr}`}
                        type="button"
                        onClick={() => navigate(item.route, item.params)}
                        className="refik-card flex min-h-[60px] items-center gap-2.5 p-3 text-left transition-transform active:scale-[0.98]"
                      >
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-navy)] text-[var(--accent-gold)]">
                          <Icon className="h-4 w-4" />
                        </span>
                        <span className="line-clamp-2 text-xs font-semibold leading-snug text-[var(--text-primary)]">
                          {label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
