import { createContext, useContext } from 'react';
import type { Translate } from './translator';

export interface TranslationContextValue {
  /** The culture-setting the user chose: an available culture or "system". */
  cultureSetting: string;
  /** All cultures the user can choose, sorted. */
  availableCultures: readonly string[];
  /** Changes the culture-setting, stores it and displays the texts in the corresponding culture. */
  selectCultureSetting: (cultureSetting: string) => void;
  /** Resolves a text by its id in the active culture. */
  translate: Translate;
}

export const TranslationContext = createContext<TranslationContextValue | null>(null);

/** Returns the translation-state of the application. Throws if it is used outside of a "TranslationProvider". */
export function useTranslation(): TranslationContextValue {
  const value = useContext(TranslationContext);
  if (value === null) {
    throw new Error('useTranslation must be used inside a TranslationProvider.');
  }
  return value;
}
