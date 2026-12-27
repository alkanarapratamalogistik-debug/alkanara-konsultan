export const SUPPORTED_LOCALES = ['id', 'en', 'zh', 'ar', 'es', 'pt', 'vi', 'ko', 'ja'] as const;
export type Locale = (typeof SUPPORTED_LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'id';

export interface LocaleMeta {
  code: Locale;
  flag: string;
  label: string;
  nativeLabel: string;
  hreflang: string;
  schemaLang: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_META: Record<Locale, LocaleMeta> = {
  id: { code: 'id', flag: '🇮🇩', label: 'ID', nativeLabel: 'Indonesia', hreflang: 'id-ID', schemaLang: 'id', dir: 'ltr' },
  en: { code: 'en', flag: '🇬🇧', label: 'EN', nativeLabel: 'English', hreflang: 'en', schemaLang: 'en', dir: 'ltr' },
  zh: { code: 'zh', flag: '🇨🇳', label: '中文', nativeLabel: '简体中文', hreflang: 'zh-Hans', schemaLang: 'zh-CN', dir: 'ltr' },
  ar: { code: 'ar', flag: '🇸🇦', label: 'AR', nativeLabel: 'العربية', hreflang: 'ar', schemaLang: 'ar', dir: 'rtl' },
  es: { code: 'es', flag: '🇪🇸', label: 'ES', nativeLabel: 'Español', hreflang: 'es', schemaLang: 'es', dir: 'ltr' },
  pt: { code: 'pt', flag: '🇵🇹', label: 'PT', nativeLabel: 'Português', hreflang: 'pt', schemaLang: 'pt', dir: 'ltr' },
  vi: { code: 'vi', flag: '🇻🇳', label: 'VI', nativeLabel: 'Tiếng Việt', hreflang: 'vi', schemaLang: 'vi', dir: 'ltr' },
  ko: { code: 'ko', flag: '🇰🇷', label: 'KO', nativeLabel: '한국어', hreflang: 'ko', schemaLang: 'ko', dir: 'ltr' },
  ja: { code: 'ja', flag: '🇯🇵', label: 'JA', nativeLabel: '日本語', hreflang: 'ja', schemaLang: 'ja', dir: 'ltr' },
};

export function isValidLocale(value: string | undefined): value is Locale {
  return Boolean(value && (SUPPORTED_LOCALES as readonly string[]).includes(value));
}

/**
 * Exact-segment language detection to prevent routes like /artikel/ from
 * falsely matching /ar/ (lesson learned from alkanaralogistik.com).
 */
export function getLocaleFromPath(pathname: string): Locale {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const loc of SUPPORTED_LOCALES) {
    if (normalized === `/${loc}` || normalized.startsWith(`/${loc}/`)) {
      return loc;
    }
  }
  return DEFAULT_LOCALE;
}

export function isRtlPath(pathname: string): boolean {
  return pathname === '/ar' || pathname.startsWith('/ar/');
}

export function stripLocalePrefix(pathname: string): string {
  const loc = getLocaleFromPath(pathname);
  if (pathname === `/${loc}` || pathname === `/${loc}/`) return '/';
  if (pathname.startsWith(`/${loc}/`)) {
    return pathname.slice(loc.length + 1);
  }
  return pathname.startsWith('/') ? pathname : `/${pathname}`;
}

export function localizedPath(locale: Locale, subPath = '/'): string {
  const clean = subPath.startsWith('/') ? subPath : `/${subPath}`;
  if (clean === '/') return `/${locale}/`;
  return `/${locale}${clean.endsWith('/') ? clean : `${clean}/`}`;
}

export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return LOCALE_META[locale].dir;
}
