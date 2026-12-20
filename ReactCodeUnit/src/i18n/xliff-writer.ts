/**
 * Creates the content of the XLIFF-2.0-file "messages.xlf" from a catalog of in-app texts (id to text in "en").
 *
 * The output is deterministic: the units are sorted by their id (ordinal, independent of the locale of the machine),
 * the line-endings are LF and the file ends with a line-break. So running the extraction twice without a change of the
 * catalog does not change the file, and the history of the file only shows real changes of the texts.
 *
 * A placeholder of a text (for example "{count}", see "formatText") is written as XLIFF-placeholder-element <ph>, so
 * that a translation-tool recognizes it as placeholder and does not translate it. Its attributes "equiv" and "disp"
 * contain the placeholder itself, so "readXliffTranslations" can convert it back.
 *
 * This file is imported by the extraction-script, which runs directly in Node.js. Therefore it must not import anything
 * and must not use browser-api.
 */
export function createXliffDocument(catalog: Readonly<Record<string, string>>): string {
  const units = Object.keys(catalog)
    .sort((left, right) => (left < right ? -1 : left > right ? 1 : 0))
    .map((id) =>
      [
        `    <unit id="${escapeXml(id)}">`,
        '      <segment>',
        `        <source>${createSourceContent(catalog[id])}</source>`,
        '      </segment>',
        '    </unit>',
      ].join('\n'),
    );
  return [
    '<?xml version="1.0" encoding="UTF-8" ?>',
    '<xliff version="2.0" xmlns="urn:oasis:names:tc:xliff:document:2.0" srcLang="en">',
    '  <file id="messages" original="src/i18n/messages.ts">',
    ...units,
    '  </file>',
    '</xliff>',
    '',
  ].join('\n');
}

const placeholderPattern = /\{\w+\}/g;

function createSourceContent(text: string): string {
  let result = '';
  let position = 0;
  let placeholderId = 0;
  for (const match of text.matchAll(placeholderPattern)) {
    const placeholder = escapeXml(match[0]);
    result += `${escapeXml(text.slice(position, match.index))}<ph id="${placeholderId}" equiv="${placeholder}" disp="${placeholder}"/>`;
    position = match.index + match[0].length;
    placeholderId += 1;
  }
  return result + escapeXml(text.slice(position));
}

function escapeXml(text: string): string {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
}
