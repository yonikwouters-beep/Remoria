import { ui, type Locale, defaultLocale, locales } from './ui';
import { canonicalSlug, pagePath } from './paths.mjs';

export { defaultLocale, locales };
export type { Locale };

export function isLocale(value: string | undefined): value is Locale {
  return !!value && (locales as readonly string[]).includes(value);
}

export function getLocale(currentLocale: string | undefined): Locale {
  return isLocale(currentLocale) ? currentLocale : defaultLocale;
}

function getByPath(obj: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((acc, key) => {
    if (acc && typeof acc === 'object' && key in (acc as Record<string, unknown>)) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

/** Look up a string translation by dot-path. */
export function t(locale: Locale, key: string): string {
  const value = getByPath(ui[locale], key) ?? getByPath(ui[defaultLocale], key);
  if (typeof value !== 'string') {
    console.warn(`[i18n] Missing string for key "${key}" in locale "${locale}"`);
    return key;
  }
  return value;
}

/** Look up arrays/objects (FAQs, plans, feature lists, …). */
export function tp<T = unknown>(locale: Locale, key: string): T {
  const value = getByPath(ui[locale], key) ?? getByPath(ui[defaultLocale], key);
  if (value === undefined) {
    console.warn(`[i18n] Missing object for key "${key}" in locale "${locale}"`);
    return [] as T;
  }
  return value as T;
}

/**
 * Pad in een taal. Schrijf altijd het Nederlandse pad, zoals `/prijzen` of `/contact#plan-een-gesprek`;
 * het adres per taal staat in paths.mjs. Een #anker blijft behouden.
 */
export function localizePath(locale: Locale, path = '/'): string {
  const [pathname, hash = ''] = path.split('#');
  const localized = pagePath(locale, (pathname || '/').replace(/^\/+|\/+$/g, ''));
  return hash ? `${localized}#${hash}` : localized;
}

/** Nederlands pad van de huidige pagina, voor de taalwisselaar: `/fr/tarifs/` -> `/prijzen`. */
export function stripLocalePrefix(pathname: string): string {
  const parts = pathname.split('/').filter(Boolean);
  const locale = parts.length && isLocale(parts[0]) && parts[0] !== defaultLocale ? (parts.shift() as Locale) : defaultLocale;
  return `/${canonicalSlug(locale, parts.join('/'))}`;
}

export const localeLabels: Record<Locale, string> = {
  nl: 'NL',
  en: 'EN',
  fr: 'FR',
};
