const xliffNamespace = 'urn:oasis:names:tc:xliff:document:2.0';

/**
 * The marker with which the synchronization of ScriptCollection marks a segment whose target is only a copy of the text
 * of its fallback and not a translation.
 */
const fallbackSubState = 'sc:fallback';

/** The texts of one culture: id of the text to the text. */
export type TranslationTable = ReadonlyMap<string, string>;

/**
 * Reads the translations of an XLIFF-2.0-file of one culture.
 *
 * A unit without a target, and a unit whose target is only the copied text of the fallback, is not contained in the
 * result, so that the text is resolved by the next culture of the fallback-chain. So the fallback is correct
 * independent of whether the file was already filled by the synchronization, and a culture like "de-AT" shows a new
 * translation of its language "de" immediately instead of the outdated copy which was taken before.
 * A placeholder-element <ph> is converted back into the placeholder of the text (for example "{count}", see
 * "formatText"): the one of the <ph> with the same id in the source, so a translation can not change a placeholder.
 * Throws if the content is not well-formed XML, because a broken translation-file is a defect which must be noticed.
 */
export function readXliffTranslations(content: string): TranslationTable {
  const xliffDocument = new DOMParser().parseFromString(content, 'application/xml');
  if (xliffDocument.getElementsByTagName('parsererror').length > 0) {
    throw new Error('The translation-file is not well-formed XML.');
  }
  const result = new Map<string, string>();
  for (const unit of Array.from(xliffDocument.getElementsByTagNameNS(xliffNamespace, 'unit'))) {
    const id = unit.getAttribute('id');
    const segment = unit.getElementsByTagNameNS(xliffNamespace, 'segment').item(0);
    if (id === null || segment === null || segment.getAttribute('subState') === fallbackSubState) {
      continue;
    }
    const target = segment.getElementsByTagNameNS(xliffNamespace, 'target').item(0);
    const source = segment.getElementsByTagNameNS(xliffNamespace, 'source').item(0);
    if (target !== null && source !== null) {
      result.set(id, getText(target, source));
    }
  }
  return result;
}

function getText(element: Element, source: Element): string {
  const placeholders = new Map<string, string>();
  for (const placeholder of Array.from(source.getElementsByTagNameNS(xliffNamespace, 'ph'))) {
    placeholders.set(placeholder.getAttribute('id') ?? '', placeholder.getAttribute('equiv') ?? '');
  }
  let result = '';
  for (const node of Array.from(element.childNodes)) {
    if (node.nodeType === node.TEXT_NODE) {
      result += node.textContent;
      continue;
    }
    const placeholder = node instanceof Element && node.localName === 'ph' ? placeholders.get(node.getAttribute('id') ?? '') : undefined;
    if (placeholder === undefined) {
      throw new Error('A target of the translation-file contains an element which is not a placeholder of its source.');
    }
    result += placeholder;
  }
  return result;
}
