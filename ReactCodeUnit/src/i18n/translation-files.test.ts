import { describe, expect, it } from 'vitest';
import { createTranslationFilesForTest, createXliffWithTranslations } from '../test-support';
import { bundledTranslationFiles } from './bundled-translation-files';
import {
  createTranslationFiles,
  getAvailableCultures,
  getCultureOfTranslationFile,
  loadTranslationTables,
} from './translation-files';

describe('translation-files', () => {
  it('returns the culture of a translation-file', () => {
    expect(getCultureOfTranslationFile('../../Other/Resources/Translations/messages.de-AT.xlf')).toBe('de-AT');
  });

  it('fails for a file which is not a translation-file', () => {
    expect(() => getCultureOfTranslationFile('messages.xlf')).toThrow('"messages.xlf" is not the path of a translation-file.');
  });

  it('assigns every file of the glob-result to its culture', () => {
    const files = createTranslationFiles({ 'x/messages.de.xlf': () => Promise.resolve('') });

    expect([...files.keys()]).toEqual(['de']);
  });

  it('offers the fallback-language and every culture which has a file, sorted', () => {
    const files = createTranslationFilesForTest({ 'de-AT': '', de: '', 'en-GB': '' });

    expect(getAvailableCultures(files)).toEqual(['de', 'de-AT', 'en', 'en-GB']);
  });

  it('loads the tables in the order of the fallback-chain and skips cultures without a file', async () => {
    const files = createTranslationFilesForTest({
      de: createXliffWithTranslations({ 'app.greeting': 'Hallo Welt!' }),
      'de-AT': createXliffWithTranslations({ 'app.greeting': 'Servus Welt!' }),
    });

    const tables = await loadTranslationTables(['de-AT', 'de', 'en'], files);

    expect(tables.map((table) => table.get('app.greeting'))).toEqual(['Servus Welt!', 'Hallo Welt!']);
  });

  it('delivers the files which CommonTasks.py maintains', () => {
    expect(bundledTranslationFiles.has('de')).toBe(true);
    expect(bundledTranslationFiles.has('de-AT')).toBe(true);
  });
});
