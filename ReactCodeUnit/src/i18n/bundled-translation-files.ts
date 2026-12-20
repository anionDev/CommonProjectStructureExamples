import { createTranslationFiles } from './translation-files';

/**
 * The translation-files which are delivered with the application. They are the files which "Other/CommonTasks.py"
 * maintains, so a culture becomes selectable as soon as its file exists, without any change of the source-code.
 */
export const bundledTranslationFiles = createTranslationFiles(
  import.meta.glob<string>('../../Other/Resources/Translations/messages.*.xlf', { query: '?raw', import: 'default' }),
);
