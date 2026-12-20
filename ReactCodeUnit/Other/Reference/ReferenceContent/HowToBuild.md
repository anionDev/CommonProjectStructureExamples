# How to build

This codeunit is a React-project written in TypeScript, built with Vite and tested with Vitest. Its user-interface uses the Material-3-components of `@material/web`.
The codeunit is buildable by using the command `scbuildcodeunits` to build the entire project which includes this codeunit.

`Other/CommonTasks.py` runs `npm run extract-translations` and synchronizes the translation-files in `Other/Resources/Translations` with the in-app texts of `src/i18n/messages.ts`. The translation-files are delivered with the application, so a culture becomes selectable as soon as its file exists.
