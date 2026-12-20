import 'package:flutter/material.dart';

import 'l10n/app_localizations.dart';
import 'settings/app_settings.dart';
import 'settings/culture_selector.dart';
import 'settings/theme_mode_selector.dart';

/// The single page of the application: the greeting and the settings (culture and theme-mode).
class HelloWorldPage extends StatelessWidget {
  const HelloWorldPage({super.key, required this.settings});

  final AppSettings settings;

  @override
  Widget build(BuildContext context) {
    final AppLocalizations localizations = AppLocalizations.of(context);
    return Scaffold(
      appBar: AppBar(title: Text(localizations.appTitle)),
      body: Center(
        child: SingleChildScrollView(
          padding: const EdgeInsets.all(16),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            children: <Widget>[
              Text(localizations.helloWorld, style: const TextStyle(fontSize: 24)),
              const SizedBox(height: 32),
              CultureSelector(settings: settings),
              const SizedBox(height: 24),
              ThemeModeSelector(settings: settings),
            ],
          ),
        ),
      ),
    );
  }
}
