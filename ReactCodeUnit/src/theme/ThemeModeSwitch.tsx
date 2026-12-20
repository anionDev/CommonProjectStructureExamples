import '@material/web/chips/chip-set.js';
import '@material/web/chips/filter-chip.js';
import type { MouseEvent } from 'react';
import { useTranslation } from '../i18n/translation-context';
import type { MessageId } from '../i18n/messages';
import { themeModes, type ThemeMode } from './theme-mode';
import { useThemeMode } from './useThemeMode';

const labelOfThemeMode: Record<ThemeMode, MessageId> = {
  light: 'theme-mode.light',
  system: 'theme-mode.system',
  dark: 'theme-mode.dark',
};

/**
 * Lets the user choose between the three modes "light", "system" and "dark".
 *
 * All three modes are visible at the same time and the active one is selected. A two-state toggle is deliberately not
 * used: it can not express "system", which is the mode most users want, because it follows their operating-system.
 */
export function ThemeModeSwitch() {
  const { translate } = useTranslation();
  const [activeThemeMode, selectThemeMode] = useThemeMode();

  const handleClick = (event: MouseEvent, themeMode: ThemeMode) => {
    // A filter-chip toggles its own selection when it is clicked. Preventing that keeps the selection controlled by the
    // active mode, so that clicking the active mode does not deselect it.
    event.preventDefault();
    selectThemeMode(themeMode);
  };

  return (
    <md-chip-set aria-label={translate('theme-mode.label')}>
      {themeModes.map((themeMode) => (
        <md-filter-chip
          key={themeMode}
          label={translate(labelOfThemeMode[themeMode])}
          selected={themeMode === activeThemeMode}
          onClick={(event) => handleClick(event, themeMode)}
        />
      ))}
    </md-chip-set>
  );
}
