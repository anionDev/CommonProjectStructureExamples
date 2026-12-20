/** The modes the user can choose. "system" follows the color-scheme which is set in the operating-system. */
export const themeModes = ['light', 'system', 'dark'] as const;

export type ThemeMode = (typeof themeModes)[number];

/** The two color-schemes a mode is resolved to. Each of them has its own palette in "src/theme/palettes.css". */
export type ColorScheme = 'light' | 'dark';

/**
 * The key under which the chosen mode is stored in the local storage, so that it survives a reload of the page and a
 * new session. The blocking script "public/apply-theme-mode.js" reads the same key and must be changed together with it.
 */
export const themeModeStorageKey = 'theme';

/** The media-query which tells whether the operating-system prefers the dark color-scheme. */
export const darkColorSchemeQuery = '(prefers-color-scheme: dark)';

/** Returns the stored mode. A missing or an invalid value is treated as "system", which is the default. */
export function readPersistedThemeMode(): ThemeMode {
  const persistedValue = localStorage.getItem(themeModeStorageKey);
  return themeModes.find((themeMode) => themeMode === persistedValue) ?? 'system';
}

export function persistThemeMode(themeMode: ThemeMode): void {
  localStorage.setItem(themeModeStorageKey, themeMode);
}

/**
 * Activates the palette of the given color-scheme.
 *
 * The palette is selected only by the attribute "data-theme" of the html-element, so neither a second stylesheet nor
 * an exchange of stylesheets at runtime is required.
 */
export function applyColorScheme(colorScheme: ColorScheme): void {
  document.documentElement.setAttribute('data-theme', colorScheme);
}
