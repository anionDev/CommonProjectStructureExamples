# ReactCodeUnit

## Purpose

`ReactCodeUnit` is the demonstration-codeunit for a React-web-application. It shows which shape such a codeunit has in a repository which implements the CommonProjectStructure, not a realistic application: the only page it serves shows a greeting and a button which counts its clicks.

## Structure

- `index.html` is the page into which the application is rendered.
- `src/App.tsx` is the component which defines the content of the page: the markup (JSX) together with its logic (TypeScript).
- `src/main.tsx` renders that component into the page.
- `src/*.test.tsx` are the unit-tests. They are located next to the source-code, as it is usual for a Vite-project.
- `vite.config.ts` configures the build and the unit-tests including the coverage-measurement.

## Build and test

The codeunit is built and tested by the scripts of the CommonProjectStructure, so it is built by the pipeline of the repository (`task bb` in the repository-root) and not by calling Vite directly. The scripts are `Other/Build/Build.py`, `Other/QualityCheck/Linting.py` and `Other/QualityCheck/RunTestcases.py`.

The npm-scripts behind them:

- `npm run build-<target-environment>` checks the types and builds the application (`Development`, `QualityCheck`, `Productive`).
- `npm run test-<target-environment>` runs the unit-tests (executed by Vitest in jsdom) including the coverage-measurement.
- `npm run lint` runs the linting.

## Run locally

Run `npm start` to serve the application with the Vite-development-server. The address is printed on startup.

## Further information

- Which requirements have to be fulfilled to run the scripts of this codeunit is documented in [Hints.md](./Other/Reference/ReferenceContent/Hints.md).
- How this codeunit is built is documented in [HowToBuild.md](./Other/Reference/ReferenceContent/HowToBuild.md).
