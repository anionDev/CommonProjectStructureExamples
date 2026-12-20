# JavaApp-reference

`JavaApp` is the demonstration-codeunit for a native android-app written in java. It is a hello-world-app with a single
page (`MainActivity`) which shows the greeting created by `Greeting` and lets the user choose the theme-mode and the
language.

- Design-system: Material 3 (`com.google.android.material`) with the theme `Theme.JavaApp` (`res/values/themes.xml`,
  based on `Theme.Material3.DayNight`). It maps the color-roles of Material 3 to the palettes `res/values/colors.xml`
  (light-mode) and `res/values-night/colors.xml` (dark-mode), which are the only place where colors are defined.
- Theme-mode: `System` (default), `Light` or `Dark`, chosen in a `MaterialButtonToggleGroup`. `ThemeMode` maps them to
  the night-modes of AppCompat, `AppTheme` stores the choice in the SharedPreferences and applies it, and
  `JavaAppApplication` applies the stored choice when the app starts.
- Translations: the texts are in `res/values/strings.xml`. `Other/CommonTasks.py` maintains the xlf-files in
  `Other/Resources/Translations` and generates the localized values-folders and `res/values/available_cultures.xml` out
  of them (see the [ReadMe.md](../../../ReadMe.md) of the codeunit). `AppCulture` applies the language the user chose.

Testcases (`JavaApp/src/test`): `Greeting` and `ThemeMode` do not need the android-framework and are tested with plain
jvm-unit-tests (`GreetingTests`, `ThemeModeTests`). `AppThemeTests` and `AppCultureTests` use SharedPreferences and the
resources of the app and therefore run with robolectric.
