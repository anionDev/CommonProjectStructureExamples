import { cleanup, fireEvent, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import { createTranslationFilesForTest, createXliffWithTranslations, mockMatchMedia, renderWithTranslations } from './test-support';

describe('App', () => {
  beforeEach(() => {
    localStorage.clear();
    mockMatchMedia(false);
  });

  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it('shows the greeting', () => {
    renderWithTranslations(<App />, createTranslationFilesForTest({}));

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Hello World!');
  });

  it('counts the clicks on the button', () => {
    renderWithTranslations(<App />, createTranslationFilesForTest({}));

    fireEvent.click(screen.getByText('Clicked 0 times'));

    expect(screen.getByText('Clicked 1 times')).toBeDefined();
  });

  it('shows the texts in the culture the user chose', async () => {
    localStorage.setItem('culture', 'de');

    renderWithTranslations(<App />, createTranslationFilesForTest({ de: createXliffWithTranslations({ 'app.click-count': '{count} mal geklickt' }) }));

    expect(await screen.findByText('0 mal geklickt')).toBeDefined();
  });
});
