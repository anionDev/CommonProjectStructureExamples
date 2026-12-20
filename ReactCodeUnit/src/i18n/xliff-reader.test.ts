import { describe, expect, it } from 'vitest';
import { readXliffTranslations } from './xliff-reader';

function createXliff(units: string): string {
  return `<?xml version="1.0" encoding="utf-8"?><xliff xmlns="urn:oasis:names:tc:xliff:document:2.0" version="2.0" srcLang="en" trgLang="de"><file id="messages">${units}</file></xliff>`;
}

describe('xliff-reader', () => {
  it('reads the target of a translated unit', () => {
    const content = createXliff('<unit id="app.greeting"><segment state="translated"><source>Hello World!</source><target>Hallo Welt!</target></segment></unit>');

    const result = readXliffTranslations(content);

    expect([...result]).toEqual([['app.greeting', 'Hallo Welt!']]);
  });

  it('skips a unit without a target', () => {
    const content = createXliff('<unit id="app.greeting"><segment><source>Hello World!</source></segment></unit>');

    const result = readXliffTranslations(content);

    expect(result.size).toBe(0);
  });

  it('skips a unit whose target is only the copied text of the fallback', () => {
    const content = createXliff(
      '<unit id="app.greeting"><segment state="initial" subState="sc:fallback"><source>Hello World!</source><target>Hello World!</target></segment></unit>',
    );

    const result = readXliffTranslations(content);

    expect(result.size).toBe(0);
  });

  it('converts a placeholder-element back into the placeholder of its source', () => {
    const content = createXliff(
      '<unit id="app.click-count"><segment state="translated"><source>Clicked <ph id="0" equiv="{count}" disp="{count}"/> times</source><target><ph id="0" equiv="{changed}" disp="{changed}"/> Mal geklickt</target></segment></unit>',
    );

    const result = readXliffTranslations(content);

    expect([...result]).toEqual([['app.click-count', '{count} Mal geklickt']]);
  });

  it('fails for a target with a placeholder which its source does not have', () => {
    const content = createXliff(
      '<unit id="app.click-count"><segment state="translated"><source>Clicked <ph id="0" equiv="{count}" disp="{count}"/> times</source><target><ph id="1" equiv="{count}" disp="{count}"/> Mal geklickt</target></segment></unit>',
    );

    expect(() => readXliffTranslations(content)).toThrow('A target of the translation-file contains an element which is not a placeholder of its source.');
  });

  it('fails for content which is not well-formed XML', () => {
    expect(() => readXliffTranslations('<xliff>')).toThrow('The translation-file is not well-formed XML.');
  });
});
