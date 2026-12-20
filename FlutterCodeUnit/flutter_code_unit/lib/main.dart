import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'app_theme.dart';
import 'hello_world_page.dart';
import 'l10n/app_localizations.dart';
import 'localization/english_framework_localizations.dart';
import 'settings/app_settings.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final AppSettings settings = AppSettings(await SharedPreferences.getInstance());
  runApp(MyApp(settings: settings));
}

class MyApp extends StatelessWidget {
  const MyApp({super.key, required this.settings});

  final AppSettings settings;

  @override
  Widget build(BuildContext context) {
    return ListenableBuilder(
      listenable: settings,
      builder: (BuildContext context, Widget? child) {
        return MaterialApp(
          onGenerateTitle: (BuildContext context) => AppLocalizations.of(context).appTitle,
          // The application's colors come from one place only (see lib/app_theme.dart): the light and the
          // dark palette. Material applies them to every widget through these two themes.
          theme: appLightTheme,
          darkTheme: appDarkTheme,
          themeMode: settings.themeMode,
          // Null (the culture-selection "System") lets Flutter resolve the device-culture against supportedLocales:
          // first by language and country, then by language only, otherwise the first supported locale, which is
          // the fallback-language "en" (see "preferred-supported-locales" in l10n.yaml).
          locale: settings.culture.locale,
          supportedLocales: AppLocalizations.supportedLocales,
          localizationsDelegates: const <LocalizationsDelegate<dynamic>>[
            ...AppLocalizations.localizationsDelegates,
            ...englishFrameworkLocalizationsDelegates,
          ],
          home: HelloWorldPage(settings: settings),
        );
      },
    );
  }
}
