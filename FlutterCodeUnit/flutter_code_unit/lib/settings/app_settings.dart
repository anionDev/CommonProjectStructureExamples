import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'culture_selection.dart';

/// The settings the user can change in the application: the culture of the in-app texts and the theme-mode.
///
/// A change takes effect immediately (listeners, for example the [MaterialApp], are notified before the value is
/// written) and is persisted in [SharedPreferences], so that it is restored at the next start of the application.
/// Without a persisted value the application follows the device: [SystemCulture] and [ThemeMode.system].
class AppSettings extends ChangeNotifier {
  /// Restores the settings which are persisted in [preferences].
  AppSettings(this._preferences)
      : _culture = _readCulture(_preferences),
        _themeMode = _readThemeMode(_preferences);

  /// The key under which the chosen culture is persisted as language-tag (for example "de-AT"). There is no value if
  /// the application follows the culture of the device.
  static const String cultureKey = 'culture';

  /// The key under which the chosen theme-mode is persisted (the name of the [ThemeMode], for example "dark").
  static const String themeModeKey = 'themeMode';

  final SharedPreferences _preferences;
  CultureSelection _culture;
  ThemeMode _themeMode;

  CultureSelection get culture => _culture;

  ThemeMode get themeMode => _themeMode;

  Future<void> setCulture(CultureSelection culture) async {
    _culture = culture;
    notifyListeners();
    switch (culture) {
      case SystemCulture():
        await _preferences.remove(cultureKey);
      case ChosenCulture(culture: final Locale locale):
        await _preferences.setString(cultureKey, locale.toLanguageTag());
    }
  }

  Future<void> setThemeMode(ThemeMode themeMode) async {
    _themeMode = themeMode;
    notifyListeners();
    await _preferences.setString(themeModeKey, themeMode.name);
  }

  static CultureSelection _readCulture(SharedPreferences preferences) {
    final String? languageTag = preferences.getString(cultureKey);
    if (languageTag == null) {
      return const SystemCulture();
    }
    // The cultures of this application consist of a language and an optional country (see Languages.txt in
    // Other/Resources/Languages), so a persisted language-tag has one or two subtags.
    final List<String> subtags = languageTag.split('-');
    return ChosenCulture(
      Locale.fromSubtags(languageCode: subtags[0], countryCode: subtags.length == 2 ? subtags[1] : null),
    );
  }

  static ThemeMode _readThemeMode(SharedPreferences preferences) {
    final String? name = preferences.getString(themeModeKey);
    return name == null ? ThemeMode.system : ThemeMode.values.byName(name);
  }
}
