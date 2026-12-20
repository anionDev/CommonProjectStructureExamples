/** The language in which every in-app text is available. Its texts are the catalog in "messages.ts". */
export const fallbackLanguage = 'en';

/** The setting which lets the culture follow the languages which are configured in the browser. */
export const systemCultureSetting = 'system';

/** The key under which the culture-setting is stored in the local storage. */
export const cultureSettingStorageKey = 'culture';

/** The languages which are written from right to left. */
const rightToLeftLanguages = new Set(['ar', 'ckb', 'dv', 'fa', 'he', 'ps', 'sd', 'ug', 'ur', 'yi']);

/** Returns the language of a culture, for example "de" for "de-AT" and "de" for "de". */
export function getLanguageOfCulture(culture: string): string {
  return culture.split('-')[0];
}

/**
 * Returns the cultures whose texts are consulted for the given culture, in the order in which they are consulted:
 * the culture itself, then its language, then the fallback-language. Every culture is contained only once.
 */
export function getFallbackChain(culture: string): string[] {
  return [...new Set([culture, getLanguageOfCulture(culture), fallbackLanguage])];
}

/**
 * Returns the available culture which fits best to the requested cultures, which are ordered by preference (like
 * "navigator.languages").
 *
 * For each requested culture the culture itself is taken if it is available, otherwise its language if that is
 * available. This is the same fallback which is used for a single text. If no requested culture fits, the
 * fallback-language is returned. The comparison is case-insensitive, because the case of a language-tag is not
 * significant.
 */
export function matchCulture(requestedCultures: readonly string[], availableCultures: readonly string[]): string {
  for (const requestedCulture of requestedCultures) {
    for (const candidate of [requestedCulture, getLanguageOfCulture(requestedCulture)]) {
      const match = availableCultures.find((availableCulture) => availableCulture.toLowerCase() === candidate.toLowerCase());
      if (match !== undefined) {
        return match;
      }
    }
  }
  return fallbackLanguage;
}

export function getTextDirection(culture: string): 'ltr' | 'rtl' {
  return rightToLeftLanguages.has(getLanguageOfCulture(culture)) ? 'rtl' : 'ltr';
}

/** Returns the stored culture-setting. A missing value or a culture which is not available is treated as "system". */
export function readPersistedCultureSetting(availableCultures: readonly string[]): string {
  const persistedValue = localStorage.getItem(cultureSettingStorageKey);
  return persistedValue !== null && availableCultures.includes(persistedValue) ? persistedValue : systemCultureSetting;
}

export function persistCultureSetting(cultureSetting: string): void {
  localStorage.setItem(cultureSettingStorageKey, cultureSetting);
}
