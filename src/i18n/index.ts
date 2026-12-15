import { useApp } from '../context/AppContext';
import { tr, type TranslationKey } from './tr';
import { en } from './en';

const dictionaries = { tr, en };

export function translate(lang: 'tr' | 'en', key: TranslationKey): string {
  return dictionaries[lang][key] ?? tr[key];
}

export function useTranslation() {
  const { settings } = useApp();
  const lang = settings.language;
  return {
    lang,
    t: (key: TranslationKey) => translate(lang, key),
  };
}
