# Hints

## Requirements

The following tools from the [tools-list](https://github.com/anionDev/ScriptCollection/blob/main/ScriptCollection/Other/Reference/ReferenceContent/Articles/RequirementsForCommonProjectStructure.md#Tools) are required to build this code-unit:

- `docfx`
- `git`
- `gitversion`
- `python`
- `scriptcollection`
- `flutter`
- `vl2svg` (renders the translation-state-diagram, see [index.md](./index.md))

The `linux`-build-target additionally needs the Linux-desktop-toolchain (see `flutter doctor` for the exact package-list of
your distribution, e.g. `clang`, `cmake`, `ninja-build`, `pkg-config`, `libgtk-3-dev`).

To create a release the following tools are also required:

- `gh`

## IDE

The recommended IDE for this codeunit is [Visual Studio Code](https://code.visualstudio.com/).
