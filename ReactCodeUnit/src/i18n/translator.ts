import { messages, type MessageId } from './messages';
import type { TranslationTable } from './xliff-reader';

export type Translate = (id: MessageId) => string;

/**
 * Creates the function which resolves a text by its id.
 *
 * The tables are consulted in the given order (the culture, then its language, see "getFallbackChain"), and the first
 * one which contains the text wins. If none contains it, the text of the fallback-language from the catalog is taken,
 * which always exists. So a text is always displayed, even if a translation is missing.
 */
export function createTranslator(tablesInFallbackOrder: readonly TranslationTable[]): Translate {
  return (id) => {
    for (const table of tablesInFallbackOrder) {
      const text = table.get(id);
      if (text !== undefined) {
        return text;
      }
    }
    return messages[id];
  };
}

/** Replaces every placeholder "{name}" in the text by the value with that name. A placeholder without a value is kept. */
export function formatText(text: string, values: Readonly<Record<string, string | number>>): string {
  return text.replace(/\{(\w+)\}/g, (placeholder, name: string) => (name in values ? String(values[name]) : placeholder));
}
