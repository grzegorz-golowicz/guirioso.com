import en from './en';

export const defaultLang = 'en';

export const languages = {
  en: 'English',
} as const;

export type Lang = keyof typeof languages;
export type UiKey = keyof typeof en;

const ui: Record<Lang, Partial<Record<UiKey, string>>> = {
  en,
};

/** Returns a lookup for one language; missing keys fall back to English. */
export function useTranslations(lang: Lang = defaultLang) {
  return (key: UiKey): string => ui[lang][key] ?? en[key];
}

/** Prefixes a root-relative path with the language, except for the default one. */
export function localizePath(lang: Lang = defaultLang, path = '/'): string {
  return lang === defaultLang ? path : `/${lang}${path}`;
}
