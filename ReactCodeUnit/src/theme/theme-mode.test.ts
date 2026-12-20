import { beforeEach, describe, expect, it } from 'vitest';
import { applyColorScheme, persistThemeMode, readPersistedThemeMode } from './theme-mode';

describe('theme-mode', () => {
  beforeEach(() => localStorage.clear());

  it('reads "system" if no mode is stored', () => {
    expect(readPersistedThemeMode()).toBe('system');
  });

  it('reads "system" if the stored value is not a mode', () => {
    localStorage.setItem('theme', 'purple');

    expect(readPersistedThemeMode()).toBe('system');
  });

  it('reads the mode which was stored before', () => {
    persistThemeMode('dark');

    expect(readPersistedThemeMode()).toBe('dark');
  });

  it('activates the palette of the color-scheme on the html-element', () => {
    applyColorScheme('dark');

    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
