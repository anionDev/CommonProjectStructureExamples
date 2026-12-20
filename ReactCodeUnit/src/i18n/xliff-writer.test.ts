import { describe, expect, it } from 'vitest';
import { createXliffDocument } from './xliff-writer';

describe('xliff-writer', () => {
  it('writes the catalog sorted by id as XLIFF 2.0 with LF-line-endings', () => {
    const catalog = { 'b.second': 'Second', 'a.first': 'First' };

    const result = createXliffDocument(catalog);

    expect(result).toBe(
      [
        '<?xml version="1.0" encoding="UTF-8" ?>',
        '<xliff version="2.0" xmlns="urn:oasis:names:tc:xliff:document:2.0" srcLang="en">',
        '  <file id="messages" original="src/i18n/messages.ts">',
        '    <unit id="a.first">',
        '      <segment>',
        '        <source>First</source>',
        '      </segment>',
        '    </unit>',
        '    <unit id="b.second">',
        '      <segment>',
        '        <source>Second</source>',
        '      </segment>',
        '    </unit>',
        '  </file>',
        '</xliff>',
        '',
      ].join('\n'),
    );
  });

  it('escapes the characters which have a meaning in XML', () => {
    const result = createXliffDocument({ 'a"b': 'Tom & <Jerry>' });

    expect(result).toContain('<unit id="a&quot;b">');
    expect(result).toContain('<source>Tom &amp; &lt;Jerry&gt;</source>');
  });

  it('writes a placeholder as placeholder-element', () => {
    const result = createXliffDocument({ 'app.click-count': 'Clicked {count} times of {total}' });

    expect(result).toContain(
      '<source>Clicked <ph id="0" equiv="{count}" disp="{count}"/> times of <ph id="1" equiv="{total}" disp="{total}"/></source>',
    );
  });

  it('writes the same output for the same catalog independent of the order of its entries', () => {
    const result = createXliffDocument({ b: 'B', a: 'A' });

    expect(result).toBe(createXliffDocument({ a: 'A', b: 'B' }));
  });
});
