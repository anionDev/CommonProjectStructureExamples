# FlutterCodeUnit

## Purpose

`FlutterCodeUnit` is the demonstration-codeunit for a Flutter-application. It shows which shape such a codeunit
has in a repository which implements the CommonProjectStructure, not a realistic application: it is a
Material-Design hello-world-application with a single page. The page lets the user choose the culture of the in-app
texts and the theme-mode (light, dark or system); both choices are persisted.

`FlutterCodeUnit` is built via `TFCPS_CodeUnitSpecific_Flutter` (from ScriptCollection), the same wrapper-classes
`DartLibraryCodeUnit` uses; only the build-target-list differs (see `Other/Build/Build.py`): `FlutterCodeUnit`
is built for the `linux`-, `web`- and `android`-targets, `DartLibraryCodeUnit` has no native build-target at all. Unlike
`DartLibraryCodeUnit`, this codeunit's `pubspec.lock` is deliberately committed, because an application (unlike
a library) should be built and tested against one reproducible, fixed set of resolved dependency-versions.

## Structure

- `flutter_code_unit` contains the Flutter-application itself: `lib/main.dart` (the application, `MyApp`),
  `lib/hello_world_page.dart` (the page), `lib/settings` (the persisted settings and their selection-widgets),
  `lib/localization` (helpers for the translated texts), `lib/l10n` (the arb-files with the in-app texts), `test` (the
  widget-testcases), `linux`, `web` and `android` (the platform-specific project-files for the three build-targets),
  `l10n.yaml` and `pubspec.yaml`.
- `Other/Resources/Translations` contains the xlf-files (XLIFF 2) in which the in-app texts are translated.
- `Other` contains the scripts and the configuration which the CommonProjectStructure defines.

## Translations

An in-app text is added only to `flutter_code_unit/lib/l10n/app_en.arb` (with its english text) and read in the code via
`AppLocalizations.of(context)`. Running `Other/CommonTasks.py` (part of every build) transfers it into the xlf-files in
`Other/Resources/Translations`, in which it is translated, and from there into the arb-files of the other cultures.
The other arb-files must not be edited by hand. Details are described in the
[reference](./Other/Reference/ReferenceContent/index.md).

## Build

The codeunit is buildable by using the command `scbuildcodeunits` to build the entire product which includes
this codeunit. Note that the `linux`-build-target is built inside a docker sibling-container (`flutter build
linux`); the `web`-build-target and the quality-checks (`flutter analyze`, `flutter test`) run directly on the
host. The `android`-build-target (app-bundle and apk) is built on an android-task-runner (`SCTaskRunnerAndroid`), see
the article "RemoteBuild" of ScriptCollection for how a runner is configured.

### Java-version and reproducible android-builds

The android-build uses java 21. This is stated in `flutter_code_unit/android/gradle/gradle-daemon-jvm.properties`
(`toolchainVersion=21`), which ScriptCollection requires and which gradle itself reads as well; the java-sourcecode is
compiled for java 21 too (see `flutter_code_unit/android/app/build.gradle.kts`). The apk is built by
`flutter build apk --release`, the way a store which builds the app from its sourcecode (for example F-Droid) builds it,
and the dependency-metadata for Google is not added to apk and app-bundle. A productive build signs the release-build
with the upload-key (environment-variables `Android_Signing_*`), every other build with the debug-key.

## Further information

- Which requirements have to be fulfilled to run the scripts of this codeunit is documented in [Hints.md](./Other/Reference/ReferenceContent/Hints.md).
