import type { MdOutlinedSelect } from '@material/web/select/outlined-select.js';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { createTranslationFilesForTest, createXliffWithTranslations, renderWithTranslations } from '../test-support';
import { CultureSelector } from './CultureSelector';
import { useTranslation } from './translation-context';

function Greeting() {
  const { translate } = useTranslation();
  return <h1>{translate('app.greeting')}</h1>;
}

const translationFiles = createTranslationFilesForTest({
  de: createXliffWithTranslations({ 'app.greeting': 'Hallo Welt!' }),
  'de-AT': createXliffWithTranslations({ 'culture.label': 'Sprache' }),
  ar: createXliffWithTranslations({ 'app.greeting': 'مرحبا بالعالم!' }),
});

function renderPage() {
  const { container } = renderWithTranslations(
    <>
      <CultureSelector />
      <Greeting />
    </>,
    translationFiles,
  );
  const cultureSelect = container.querySelector<MdOutlinedSelect>('md-outlined-select');
  if (cultureSelect === null) {
    throw new Error('The culture-selector was not rendered.');
  }
  return cultureSelect;
}

/**
 * Selects a culture like a user does: the select takes the value and then notifies about the change. The select knows
 * its options only after it was rendered, which happens asynchronously.
 */
async function selectCulture(cultureSelect: MdOutlinedSelect, culture: string) {
  await cultureSelect.updateComplete;
  cultureSelect.value = culture;
  fireEvent.change(cultureSelect);
}

describe('TranslationProvider', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['en-US']);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it('offers "system" and every available culture', () => {
    const cultureSelect = renderPage();

    const offeredValues = Array.from(cultureSelect.querySelectorAll('md-select-option')).map((option) => option.getAttribute('value') ?? option.value);

    expect(offeredValues).toEqual(['system', 'ar', 'de', 'de-AT', 'en']);
  });

  it('displays the texts in the culture the user selects and stores the selection', async () => {
    const cultureSelect = renderPage();

    await selectCulture(cultureSelect, 'de');

    expect(await screen.findByRole('heading', { name: 'Hallo Welt!' })).toBeDefined();
    expect(localStorage.getItem('culture')).toBe('de');
    expect(document.documentElement.lang).toBe('de');
  });

  it('takes a text of a culture from its language if the culture does not have it', async () => {
    localStorage.setItem('culture', 'de-AT');

    const cultureSelect = renderPage();

    expect(await screen.findByRole('heading', { name: 'Hallo Welt!' })).toBeDefined();
    expect(cultureSelect.label).toBe('Sprache');
  });

  it('follows the languages of the browser in the setting "system"', async () => {
    vi.spyOn(navigator, 'languages', 'get').mockReturnValue(['de-CH', 'en']);

    const cultureSelect = renderPage();

    expect(await screen.findByRole('heading', { name: 'Hallo Welt!' })).toBeDefined();
    expect(cultureSelect.value).toBe('system');
    expect(document.documentElement.lang).toBe('de');
  });

  it('sets the text-direction of a culture which is written from right to left', async () => {
    localStorage.setItem('culture', 'ar');

    renderPage();

    expect(await screen.findByRole('heading', { name: 'مرحبا بالعالم!' })).toBeDefined();
    expect(document.documentElement.dir).toBe('rtl');
  });

  it('fails if a text is used outside of a provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(() => render(<Greeting />)).toThrow('useTranslation must be used inside a TranslationProvider.');
  });
});
