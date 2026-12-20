# JavaApp

## Purpose

`JavaApp` is the demonstration-codeunit for a native android-app written in java. It shows which shape such a codeunit
has in a repository which implements the CommonProjectStructure, not a realistic application: it is a hello-world-app
with a single page, which shows the greeting and lets the user choose the theme-mode and the language.

`JavaApp` is built via `TFCPS_CodeUnitSpecific_Android` (from ScriptCollection).

## Structure

The gradle-project is located in `JavaApp` and contains its testcases in its own `src/test`-folder, because that is the
layout gradle and the android-gradle-plugin define.

- `JavaApp/src/main/java/de/aniondev/javaapp/MainActivity.java`: the only page of the app.
- `JavaApp/src/main/java/de/aniondev/javaapp/Greeting.java`: creates the greeting the page shows. It does not depend on
  the android-framework, so it is tested with jvm-unit-tests (`JavaApp/src/test`).
- `JavaApp/src/main/java/de/aniondev/javaapp/ThemeMode.java` and `AppTheme.java`: the theme-modes and the stored choice
  of the user (see "Colors and theme-modes").
- `JavaApp/src/main/java/de/aniondev/javaapp/JavaAppApplication.java`: applies the chosen theme-mode when the app starts.
- `JavaApp/src/main/java/de/aniondev/javaapp/AppCulture.java`: the language which the user chose (see "Translations").
- `Other` contains the scripts and the configuration which the CommonProjectStructure defines.

## Colors and theme-modes

The user-interface uses Material 3 of the library "Material Components for Android" (`com.google.android.material`),
and the page is an `AppCompatActivity`.

- The colors are defined only in the two palettes `JavaApp/src/main/res/values/colors.xml` (light-mode) and
  `JavaApp/src/main/res/values-night/colors.xml` (dark-mode), which define the same color-names. To change the
  appearance of the app, only these files are changed.
- The theme `Theme.JavaApp` in `JavaApp/src/main/res/values/themes.xml` (based on `Theme.Material3.DayNight`) maps the
  color-roles of Material 3 (`colorPrimary`, `colorSurface`, ...) once to these colors. Android takes the palette of
  the active theme-mode, and every page and component takes its colors from the theme, so no layout defines a color.
- The page offers the theme-modes `System` (follow the operating-system, the default), `Light` and `Dark` as a
  `MaterialButtonToggleGroup`, which shows all of them and checks the active one. `AppTheme` stores the choice in the
  SharedPreferences of the app and applies it via `AppCompatDelegate.setDefaultNightMode`; `JavaAppApplication` applies
  the stored choice when the app starts, before the first page is shown.

## Translations

Every text which the app shows is a text-resource in `JavaApp/src/main/res/values/strings.xml` (english, which is the
fallback-language). `Other/CommonTasks.py` calls `organize_translations` of ScriptCollection, which

- writes these texts into `Other/Resources/Translations/messages.xlf` (XLIFF 2) and creates and synchronizes
  `messages.<culture>.xlf` for every available culture,
- generates the localized resources (`JavaApp/src/main/res/values-<culture>`) out of the translations in these files,
- generates the list of the available cultures (`JavaApp/src/main/res/values/available_cultures.xml`) and the
  translation-state (`Other/Resources/TranslationState`).

The generated files must not be modified manually; the translations are filled into the xlf-files by a
translation-service. Android selects a text in the order culture (for example `de-AT`), language (`de`), english.

The user chooses the language on the page (`System` or one of the available cultures). `AppCulture` applies it via
`AppCompatDelegate.setApplicationLocales`; on android 13 and newer the operating-system stores the choice, on android 12
and older AppCompat does (the service `AppLocalesMetadataHolderService` with `autoStoreLocales` in the manifest).

## Build and test

The codeunit is built and tested by the scripts of the CommonProjectStructure, so by the pipeline of the repository and
not by calling gradle directly. All gradle-tasks are run on an android-task-runner (`SCTaskRunnerAndroid`) because they
require the android-sdk.

What the scripts run:

- `Other/Build/Build.py`: `gradlew bundleRelease assembleRelease cyclonedxBom`. The results are stored in
  `Other/Artifacts/BuildResult_AAB`, `Other/Artifacts/BuildResult_APK` and `Other/Artifacts/BOM`.
- `Other/QualityCheck/Linting.py`: `gradlew lintDebug`. The ruleset is configured in the `lint`-block of
  `JavaApp/build.gradle`.
- `Other/QualityCheck/RunTestcases.py`: `gradlew createDebugUnitTestCoverageReport`, which runs the jvm-unit-tests and
  generates their coverage-report.

## Java-version

The app is built with java 21. ScriptCollection requires every android-app to state its java-version (17, 21 or 25) and
has no default for it; it is stated in `JavaApp/gradle/gradle-daemon-jvm.properties` (`toolchainVersion=21`). Gradle
itself reads this file as well, and ScriptCollection runs every gradle-task on the android-task-runner with `JAVA_HOME`
set to the JDK of that version. The sourcecode is compiled for java 21 too (`compileOptions` in `JavaApp/build.gradle`).

## Reproducible builds

The apk in `Other/Artifacts/BuildResult_APK` is the one `gradlew assembleRelease` builds, which is also what a store
which builds the app from its sourcecode (for example F-Droid) builds. The gradle-version, the java-version and the
versions of the plugins and dependencies are pinned by the repository, and `JavaApp/build.gradle` disables the encrypted
dependency-metadata for Google (`dependenciesInfo`), which F-Droid rejects. Together this allows such a store to verify
that its own build of a version is identical to the apk of the developer and to publish the apk signed by the
developer. See the article "RemoteBuild" in the reference of ScriptCollection for the details.

## Signing

- A productive build (`scbuildcodeunits --targetenvironment Productive`) signs the release-build with the upload-key.
  The upload-key is taken from the environment-variables `Android_Signing_Keystore` (base64-encoding of the
  keystore-file), `Android_Signing_StorePassword`, `Android_Signing_KeyAlias` and `Android_Signing_KeyPassword`; the
  productive build fails if one of them is missing. ScriptCollection gives them to gradle on the android-task-runner
  without transferring them as part of the repository, and `JavaApp/build.gradle` uses them in its `signingConfigs`.
- Every other build is signed with the debug-key of the android-task-runner. Its apk can be installed for testing.

## Further information

- Which requirements have to be fulfilled to run the scripts of this codeunit is documented in [Hints.md](./Other/Reference/ReferenceContent/Hints.md).
- How this codeunit is built is documented in [HowToBuild.md](./Other/Reference/ReferenceContent/HowToBuild.md).
