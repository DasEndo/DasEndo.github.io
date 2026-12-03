// Dependency-free language rules, shared by the app, the build and the unit tests.
export const locales = ['de', 'en'];
export const defaultLocale = 'de';
// Visitors whose browser asks for neither language get the international version.
export const fallbackLocale = 'en';
const storageKey = 'locale';

// Content values are either plain (shared) or keyed by locale: { de: '…', en: '…' }.
export function localize(value, locale) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return value;
  return value[locale] ?? value[defaultLocale];
}

// The build's inline redirect script mirrors this; see tools/build.mjs.
export function detectLocale(stored, languages = []) {
  if (locales.includes(stored)) return stored;
  for (const language of languages) {
    const base = String(language).slice(0, 2).toLowerCase();
    if (locales.includes(base)) return base;
  }
  return fallbackLocale;
}

export function preferredLocale() {
  if (typeof window === 'undefined') return defaultLocale;
  let stored = null;
  try { stored = localStorage.getItem(storageKey); } catch { /* storage may be blocked */ }
  return detectLocale(stored, navigator.languages?.length ? navigator.languages : [navigator.language]);
}

export function rememberLocale(locale) {
  try { localStorage.setItem(storageKey, locale); } catch { /* storage may be blocked */ }
}
