import { fallbackLanguage } from './culture';
import { readXliffTranslations, type TranslationTable } from './xliff-reader';

/** The translation-files of the cultures: culture to a function which loads the content of its file. */
export type TranslationFiles = ReadonlyMap<string, () => Promise<string>>;

/**
 * Returns the culture of a file "messages.<culture>.xlf". Throws for any other file-name, because then the pattern
 * of the files and this function do not fit together anymore.
 */
export function getCultureOfTranslationFile(path: string): string {
  const match = /messages\.([^./]+)\.xlf$/.exec(path);
  if (match === null) {
    throw new Error(`"${path}" is not the path of a translation-file.`);
  }
  return match[1];
}

/**
 * Creates the translation-files from the result of "import.meta.glob".
 *
 * The files are loaded lazily, so that only the cultures which are really used are downloaded.
 */
export function createTranslationFiles(globResult: Readonly<Record<string, () => Promise<string>>>): TranslationFiles {
  return new Map(Object.entries(globResult).map(([path, load]) => [getCultureOfTranslationFile(path), load]));
}

/** Returns all cultures which can be selected: the fallback-language and every culture which has a translation-file. */
export function getAvailableCultures(translationFiles: TranslationFiles): string[] {
  return [...new Set([fallbackLanguage, ...translationFiles.keys()])].sort();
}

/**
 * Loads the tables of the given cultures in the same order. A culture without a translation-file (the
 * fallback-language) is skipped, because its texts are the catalog itself.
 */
export async function loadTranslationTables(
  culturesInFallbackOrder: readonly string[],
  translationFiles: TranslationFiles,
): Promise<TranslationTable[]> {
  const loaders = culturesInFallbackOrder.flatMap((culture) => {
    const load = translationFiles.get(culture);
    return load === undefined ? [] : [load];
  });
  const contents = await Promise.all(loaders.map((load) => load()));
  return contents.map(readXliffTranslations);
}
