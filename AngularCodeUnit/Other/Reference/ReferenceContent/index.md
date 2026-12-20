# AngularCodeUnit-reference

## User-settings-page

The page `/user/settings` is the only page of this codeunit. It shows one row per setting:

- **Color scheme**: the control `ngx-darkmode-toggle-button` of `@aniondev/ngx-darkmode-toggle-button`, which applies the chosen color-scheme directly.
- **Language**: the control `ngx-culture-selector` of `@aniondev/ngx-culture-selector`. It offers a fixed list of cultures (English, German, Spanish) which is independent of the translations contained in the application, because it currently only serves to demonstrate the control. The chosen culture is kept in the component, but it is not applied to the application yet.

## Translations

The supported languages are taken from ScriptCollection: `Other/CommonTasks.py` passes `GeneralUtilities.get_common_supported_ui_languages_for_angular(True)` to `organize_translations`. This creates and synchronizes the files in `Other/Resources/Translations`, writes the list of languages to `Other/Resources/Languages/Languages.txt` and the translation-state to `Other/Resources/TranslationState`. `i18n.locales` in `angular.json` references the xlf-file of every one of these languages except the source-locale `en`.

Example picture:

![Image not available](images/Example.png "Example picture")
