// Writes the catalog of the in-app texts into "Other/Resources/Translations/messages.xlf".
// It is executed by "npm run extract-translations", which "Other/CommonTasks.py" calls before it synchronizes the
// files of the other cultures with that file. It runs directly in Node.js, which strips the TypeScript-types.
import { mkdirSync, writeFileSync } from 'node:fs';
import { messages } from '../src/i18n/messages.ts';
import { createXliffDocument } from '../src/i18n/xliff-writer.ts';

const translationsFolder = new URL('../Other/Resources/Translations/', import.meta.url);
mkdirSync(translationsFolder, { recursive: true });
writeFileSync(new URL('messages.xlf', translationsFolder), createXliffDocument(messages), 'utf8');
