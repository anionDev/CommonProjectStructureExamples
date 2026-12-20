import { describe, expect, it } from 'vitest';
import { createTranslator, formatText } from './translator';

describe('translator', () => {
  const cultureTable = new Map([['app.greeting', 'Servus Welt!']]);
  const languageTable = new Map([
    ['app.greeting', 'Hallo Welt!'],
    ['theme-mode.dark', 'Dunkel'],
  ]);

  it('takes the text of the desired-culture if it exists there', () => {
    const translate = createTranslator([cultureTable, languageTable]);

    expect(translate('app.greeting')).toBe('Servus Welt!');
  });

  it('takes the text of the language if it does not exist in the desired-culture', () => {
    const translate = createTranslator([cultureTable, languageTable]);

    expect(translate('theme-mode.dark')).toBe('Dunkel');
  });

  it('takes the text of the fallback-language if it exists neither in the desired-culture nor in the language', () => {
    const translate = createTranslator([cultureTable, languageTable]);

    expect(translate('theme-mode.light')).toBe('Light');
  });

  it('replaces the placeholders of a text', () => {
    expect(formatText('Clicked {count} times', { count: 3 })).toBe('Clicked 3 times');
  });

  it('keeps a placeholder which has no value', () => {
    expect(formatText('Clicked {count} times', {})).toBe('Clicked {count} times');
  });
});
