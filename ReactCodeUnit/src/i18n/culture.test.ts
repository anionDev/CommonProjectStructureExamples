import { beforeEach, describe, expect, it } from 'vitest';
import {
  getFallbackChain,
  getLanguageOfCulture,
  getTextDirection,
  matchCulture,
  persistCultureSetting,
  readPersistedCultureSetting,
} from './culture';

describe('culture', () => {
  beforeEach(() => localStorage.clear());

  it('returns the language of a culture', () => {
    expect(getLanguageOfCulture('de-AT')).toBe('de');
    expect(getLanguageOfCulture('de')).toBe('de');
  });

  it('consults the culture, then its language, then the fallback-language', () => {
    expect(getFallbackChain('de-AT')).toEqual(['de-AT', 'de', 'en']);
  });

  it('contains every culture of the fallback-chain only once', () => {
    expect(getFallbackChain('de')).toEqual(['de', 'en']);
    expect(getFallbackChain('en')).toEqual(['en']);
  });

  it('matches a requested culture which is available', () => {
    expect(matchCulture(['de-AT'], ['de', 'de-AT', 'en'])).toBe('de-AT');
  });

  it('matches the language of a requested culture which is not available', () => {
    expect(matchCulture(['de-DE'], ['de', 'de-AT', 'en'])).toBe('de');
  });

  it('matches case-insensitive and returns the spelling of the available culture', () => {
    expect(matchCulture(['DE-at'], ['de', 'de-AT', 'en'])).toBe('de-AT');
  });

  it('matches the requested cultures in the order of preference', () => {
    expect(matchCulture(['xx-YY', 'fr-CA', 'de'], ['de', 'en', 'fr'])).toBe('fr');
  });

  it('matches the fallback-language if no requested culture is available', () => {
    expect(matchCulture(['xx-YY'], ['de', 'en'])).toBe('en');
  });

  it('returns the text-direction of a culture', () => {
    expect(getTextDirection('ar-EG')).toBe('rtl');
    expect(getTextDirection('de-AT')).toBe('ltr');
  });

  it('reads "system" if no culture-setting is stored', () => {
    expect(readPersistedCultureSetting(['de', 'en'])).toBe('system');
  });

  it('reads "system" if the stored culture is not available', () => {
    persistCultureSetting('fr');

    expect(readPersistedCultureSetting(['de', 'en'])).toBe('system');
  });

  it('reads the culture-setting which was stored before', () => {
    persistCultureSetting('de');

    expect(readPersistedCultureSetting(['de', 'en'])).toBe('de');
  });
});
