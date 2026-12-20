import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  getFallbackChain,
  getTextDirection,
  matchCulture,
  persistCultureSetting,
  readPersistedCultureSetting,
  systemCultureSetting,
} from './culture';
import { TranslationContext, type TranslationContextValue } from './translation-context';
import { getAvailableCultures, loadTranslationTables, type TranslationFiles } from './translation-files';
import { createTranslator, type Translate } from './translator';

interface TranslationProviderProps {
  /** The translation-files of the cultures. They are passed in (instead of being imported here) so that tests can provide own files. */
  translationFiles: TranslationFiles;
  children: ReactNode;
}

/**
 * Provides the texts of the active culture to the components below it (see "useTranslation").
 *
 * The culture-setting is restored from the local storage. The setting "system" is resolved with the languages of the
 * browser. Whenever the active culture changes, the files of its fallback-chain are loaded and the texts are
 * displayed in it as soon as they are loaded. Until then the texts of the previous culture stay visible, which are the
 * texts of the fallback-language on the first render. The language and the text-direction of the document are set as
 * well, so that the browser and assistive technologies treat the page as text of that culture.
 */
export function TranslationProvider({ translationFiles, children }: TranslationProviderProps) {
  const availableCultures = useMemo(() => getAvailableCultures(translationFiles), [translationFiles]);
  const [cultureSetting, setCultureSetting] = useState(() => readPersistedCultureSetting(availableCultures));
  const [translate, setTranslate] = useState<Translate>(() => createTranslator([]));
  const activeCulture =
    cultureSetting === systemCultureSetting ? matchCulture(navigator.languages, availableCultures) : cultureSetting;

  useEffect(() => {
    document.documentElement.lang = activeCulture;
    document.documentElement.dir = getTextDirection(activeCulture);
    // A load which finishes after the culture was changed again must not overwrite the texts of the newer culture.
    let isActiveCultureLoad = true;
    void loadTranslationTables(getFallbackChain(activeCulture), translationFiles).then((tables) => {
      if (isActiveCultureLoad) {
        setTranslate(() => createTranslator(tables));
      }
    });
    return () => {
      isActiveCultureLoad = false;
    };
  }, [activeCulture, translationFiles]);

  const selectCultureSetting = useCallback((selectedCultureSetting: string) => {
    persistCultureSetting(selectedCultureSetting);
    setCultureSetting(selectedCultureSetting);
  }, []);

  const contextValue = useMemo<TranslationContextValue>(
    () => ({ cultureSetting, availableCultures, selectCultureSetting, translate }),
    [cultureSetting, availableCultures, selectCultureSetting, translate],
  );

  return <TranslationContext value={contextValue}>{children}</TranslationContext>;
}
