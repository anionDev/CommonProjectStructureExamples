/**
 * The catalog of all in-app texts: the id of each text and its text in the fallback-language "en".
 *
 * This catalog is the only place where in-app texts are written. Components never contain a text of their own but
 * resolve it by its id (see "useTranslation"). "npm run extract-translations" writes this catalog into
 * "Other/Resources/Translations/messages.xlf", from which the files of the other cultures are synchronized.
 * A placeholder in curly braces (for example "{count}") is replaced at runtime, see "formatText".
 *
 * This file is also imported by the extraction-script, which runs directly in Node.js. Therefore it must not import
 * anything and must only use TypeScript-syntax which Node.js can strip.
 */
export const messages = {
  'app.greeting': 'Hello World!',
  'app.click-count': 'Clicked {count} times',
  'culture.label': 'Language',
  'culture.system': 'System language',
  'theme-mode.label': 'Color scheme',
  'theme-mode.light': 'Light',
  'theme-mode.system': 'System',
  'theme-mode.dark': 'Dark',
} as const;

export type MessageId = keyof typeof messages;
