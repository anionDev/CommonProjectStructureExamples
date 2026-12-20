# ReactCodeUnit

## Purpose

`ReactCodeUnit` is the demonstration-codeunit for a React-web-application. It shows which shape such a codeunit has in a repository which implements the CommonProjectStructure, not a realistic application: the only page it serves shows a greeting and a button which counts its clicks, a switch for the color-scheme and a selector for the language.

## Structure

- `index.html` is the page into which the application is rendered.
- `public/apply-theme-mode.js` activates the palette of the stored color-scheme before the application is loaded, so that the page is not drawn without a palette for a moment.
- `src/App.tsx` is the component which defines the content of the page: the markup (JSX) together with its logic (TypeScript).
- `src/main.tsx` renders that component into the page.
- `src/theme` contains the color-palettes and the switch for the color-scheme, see [Theme](#theme).
- `src/i18n` contains the in-app texts and their translation, see [Translations](#translations).
- `src/material-web.d.ts` declares the elements of `@material/web` for JSX.
- `src/*.test.tsx` and `src/**/*.test.ts(x)` are the unit-tests. They are located next to the source-code, as it is usual for a Vite-project. `src/test-setup.ts` and `src/test-support.tsx` are used only by the tests.
- `scripts/extract-translations.ts` writes the in-app texts into `Other/Resources/Translations/messages.xlf`.
- `vite.config.ts` configures the build and the unit-tests including the coverage-measurement.

## Theme

The design-system is Material 3 by using the components of [`@material/web`](https://github.com/material-components/material-web).

- `src/theme/palettes.css` is the single source of truth for all colors. It contains exactly two palettes, one for the light-mode and one for the dark-mode, as Material-3-system-tokens (`--md-sys-color-*`). No other file defines a color: the components of `@material/web` and the own styles (`src/styles.css`) read their colors from these tokens. To change the colors of the application change only this file.
- The palette is selected by the attribute `data-theme` (`light` or `dark`) of the html-element.
- `src/theme/ThemeModeSwitch.tsx` lets the user choose between the modes `light`, `system` and `dark`. All three are visible at the same time and the active one is selected. The choice is stored in the local storage (key `theme`) and restored on the next visit. The default is `system`, which follows the color-scheme of the operating-system (`prefers-color-scheme`), also when that setting changes while the application is running.

## Translations

The in-app texts are translated as described in the specification `common-projects-structure-translations` of the repository.

- All in-app texts are contained in the catalog `src/i18n/messages.ts` (id of the text and its English text). Components never contain a text of their own but resolve it with `translate(<id>)` from `useTranslation()`. A placeholder like `{count}` is replaced with `formatText`.
- `Other/CommonTasks.py` maintains the translation-files in `Other/Resources/Translations`: it runs `npm run extract-translations`, which writes the catalog into `messages.xlf` (XLIFF 2.0), creates `messages.<culture>.xlf` for every supported culture and synchronizes these files with `messages.xlf`. A text which is not translated yet contains the text of its fallback. These files are generated and must not be edited by hand, the translations are filled by a translation-service.
- At runtime the file of the chosen culture is loaded when it is needed. A text is displayed in the chosen culture if it is translated there, otherwise in its language (for example `de` for `de-AT`), otherwise in English.
- `src/i18n/CultureSelector.tsx` offers every culture which has a translation-file, plus `system`, which takes the best fitting culture for the languages of the browser. The choice is stored in the local storage (key `culture`).

To add an in-app text add it to `src/i18n/messages.ts`, use it with `translate`, and run `python CommonTasks.py` in the folder `Other`.

## Build and test

The codeunit is built and tested by the scripts of the CommonProjectStructure, so it is built by the pipeline of the repository (`task bb` in the repository-root) and not by calling Vite directly. The scripts are `Other/CommonTasks.py`, `Other/Build/Build.py`, `Other/QualityCheck/Linting.py` and `Other/QualityCheck/RunTestcases.py`.

The npm-scripts behind them:

- `npm run build-<target-environment>` checks the types and builds the application (`Development`, `QualityCheck`, `Productive`).
- `npm run test-<target-environment>` runs the unit-tests (executed by Vitest in jsdom) including the coverage-measurement.
- `npm run lint` runs the linting.
- `npm run extract-translations` writes the in-app texts into `Other/Resources/Translations/messages.xlf`.

## Run locally

Run `npm start` to serve the application with the Vite-development-server. The address is printed on startup.

## Further information

- Which requirements have to be fulfilled to run the scripts of this codeunit is documented in [Hints.md](./Other/Reference/ReferenceContent/Hints.md).
- How this codeunit is built is documented in [HowToBuild.md](./Other/Reference/ReferenceContent/HowToBuild.md).
