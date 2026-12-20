import { useCallback, useEffect, useState } from 'react';
import {
  applyColorScheme,
  darkColorSchemeQuery,
  persistThemeMode,
  readPersistedThemeMode,
  type ThemeMode,
} from './theme-mode';

/**
 * Holds the mode the user chose and applies the corresponding palette to the document.
 *
 * The mode is restored from the local storage on the first render and stored again on every change. In the mode
 * "system" the color-scheme of the operating-system is applied, and a change of that setting while the application is
 * running is applied immediately, because the user expects the application to follow the operating-system at any time.
 */
export function useThemeMode(): [ThemeMode, (themeMode: ThemeMode) => void] {
  const [themeMode, setThemeMode] = useState<ThemeMode>(readPersistedThemeMode);

  useEffect(() => {
    if (themeMode !== 'system') {
      applyColorScheme(themeMode);
      return undefined;
    }
    const mediaQueryList = window.matchMedia(darkColorSchemeQuery);
    const applySystemColorScheme = () => applyColorScheme(mediaQueryList.matches ? 'dark' : 'light');
    applySystemColorScheme();
    mediaQueryList.addEventListener('change', applySystemColorScheme);
    return () => mediaQueryList.removeEventListener('change', applySystemColorScheme);
  }, [themeMode]);

  const selectThemeMode = useCallback((selectedThemeMode: ThemeMode) => {
    persistThemeMode(selectedThemeMode);
    setThemeMode(selectedThemeMode);
  }, []);

  return [themeMode, selectThemeMode];
}
