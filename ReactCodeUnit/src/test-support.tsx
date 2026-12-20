import { render, type RenderResult } from '@testing-library/react';
import type { ReactNode } from 'react';
import { vi } from 'vitest';
import { TranslationProvider } from './i18n/TranslationProvider';
import type { TranslationFiles } from './i18n/translation-files';

/** A replacement of "window.matchMedia" (which jsdom does not provide) whose result can be changed by the test. */
export interface MatchMediaMock {
  /** Changes whether the operating-system prefers the dark color-scheme and notifies the listeners like a browser. */
  setPrefersDark: (prefersDark: boolean) => void;
  /** The number of listeners which are currently registered. */
  getListenerCount: () => number;
}

export function mockMatchMedia(prefersDark: boolean): MatchMediaMock {
  const listeners = new Set<() => void>();
  const mediaQueryList = {
    matches: prefersDark,
    addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
  };
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => mediaQueryList),
  );
  return {
    setPrefersDark: (newPrefersDark) => {
      mediaQueryList.matches = newPrefersDark;
      listeners.forEach((listener) => listener());
    },
    getListenerCount: () => listeners.size,
  };
}

/** Creates translation-files with the given contents, which are available without loading anything from the disk. */
export function createTranslationFilesForTest(contents: Readonly<Record<string, string>>): TranslationFiles {
  return new Map(Object.entries(contents).map(([culture, content]) => [culture, () => Promise.resolve(content)]));
}

/** Creates the content of a translation-file which contains the given translations. */
export function createXliffWithTranslations(translations: Readonly<Record<string, string>>): string {
  const units = Object.entries(translations).map(
    ([id, text]) => `<unit id="${id}"><segment state="translated"><source>-</source><target>${text}</target></segment></unit>`,
  );
  return `<xliff version="2.0" xmlns="urn:oasis:names:tc:xliff:document:2.0" srcLang="en"><file id="messages">${units.join('')}</file></xliff>`;
}

export function renderWithTranslations(ui: ReactNode, translationFiles: TranslationFiles): RenderResult {
  return render(<TranslationProvider translationFiles={translationFiles}>{ui}</TranslationProvider>);
}
