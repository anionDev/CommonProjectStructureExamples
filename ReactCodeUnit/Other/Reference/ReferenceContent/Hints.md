# Hints

## Requirements

- Node.js (version 22.22.2 or newer of the 22-line, 24.15.0 or newer of the 24-line, or 26 or newer) including npm. `npm run extract-translations` runs a TypeScript-file directly in Node.js, which requires that Node.js strips the types by default.
- The tools which ScriptCollection requires to run the scripts of a node-codeunit, especially `epew`, `cyclonedx-npm`, `reportgenerator`, `docfx` and `vl2svg` (renders the translation-state in `Other/Resources/TranslationState`).

## IDE

The recommended IDE for this codeunit is [Visual Studio Code](https://code.visualstudio.com/).

## Colors

All colors are defined in `src/theme/palettes.css`, which contains one palette for the light-mode and one for the dark-mode as Material-3-system-tokens (`--md-sys-color-*`). Never define a color anywhere else: a component or a style reads its color with `var(--md-sys-color-<role>)`.

## In-app texts

Every in-app text is contained in `src/i18n/messages.ts` and is used with `translate(<id>)` of `useTranslation()`. After adding, changing or removing a text run `python CommonTasks.py` in the folder `Other`, which updates the files in `Other/Resources/Translations`. Do not edit these files by hand and do not translate texts in them by hand.

## Unit-tests with elements of `@material/web`

- The elements of `@material/web` are rendered in their shadow-DOM, which the queries of the Testing Library do not search. Find such an element by its tag-name and check its properties (for example `label` or `selected`).
- The elements render asynchronously. Await `updateComplete` of an element before interacting with its content (for example the options of a select).
- An element can be registered only once per page, so a test-file must not import a module which registers elements twice (for example by `vi.resetModules()`).
- `vite.config.ts` makes the tests load the browser-builds of Lit, and `src/test-setup.ts` adds the methods of `ElementInternals` which jsdom does not implement.
