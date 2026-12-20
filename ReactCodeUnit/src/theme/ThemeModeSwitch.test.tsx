import type { MdFilterChip } from '@material/web/chips/filter-chip.js';
import { cleanup, fireEvent } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTranslationFilesForTest, mockMatchMedia, renderWithTranslations } from '../test-support';
import { ThemeModeSwitch } from './ThemeModeSwitch';

function renderThemeModeSwitch(): MdFilterChip[] {
  const { container } = renderWithTranslations(<ThemeModeSwitch />, createTranslationFilesForTest({}));
  return Array.from(container.querySelectorAll<MdFilterChip>('md-filter-chip'));
}

function getChip(chips: MdFilterChip[], label: string): MdFilterChip {
  const chip = chips.find((candidate) => candidate.label === label);
  if (chip === undefined) {
    throw new Error(`There is no chip with the label "${label}".`);
  }
  return chip;
}

function getSelectedLabels(chips: MdFilterChip[]): string[] {
  return chips.filter((chip) => chip.selected).map((chip) => chip.label);
}

describe('ThemeModeSwitch', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-theme');
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('shows all three modes and selects "system" if nothing is stored', () => {
    mockMatchMedia(false);

    const chips = renderThemeModeSwitch();

    expect(chips.map((chip) => chip.label)).toEqual(['Light', 'System', 'Dark']);
    expect(getSelectedLabels(chips)).toEqual(['System']);
  });

  it('applies and stores the mode the user selects', () => {
    mockMatchMedia(false);
    const chips = renderThemeModeSwitch();

    fireEvent.click(getChip(chips, 'Dark'));

    expect(getSelectedLabels(chips)).toEqual(['Dark']);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(localStorage.getItem('theme')).toBe('dark');
  });

  it('keeps the active mode selected if it is clicked again', () => {
    mockMatchMedia(false);
    localStorage.setItem('theme', 'light');
    const chips = renderThemeModeSwitch();

    fireEvent.click(getChip(chips, 'Light'));

    expect(getSelectedLabels(chips)).toEqual(['Light']);
  });

  it('restores the stored mode on load', () => {
    mockMatchMedia(true);
    localStorage.setItem('theme', 'light');

    const chips = renderThemeModeSwitch();

    expect(getSelectedLabels(chips)).toEqual(['Light']);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('follows the color-scheme of the operating-system in the mode "system"', () => {
    const matchMediaMock = mockMatchMedia(true);
    renderThemeModeSwitch();
    const colorSchemeOnLoad = document.documentElement.getAttribute('data-theme');

    matchMediaMock.setPrefersDark(false);

    expect(colorSchemeOnLoad).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });

  it('stops following the operating-system when a fixed mode is selected', () => {
    const matchMediaMock = mockMatchMedia(false);
    const chips = renderThemeModeSwitch();

    fireEvent.click(getChip(chips, 'Light'));
    matchMediaMock.setPrefersDark(true);

    expect(matchMediaMock.getListenerCount()).toBe(0);
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
  });
});
