import 'package:flutter/material.dart';

import '../l10n/app_localizations.dart';
import 'app_settings.dart';

/// Lets the user choose the theme-mode. All three modes (system, light, dark) are visible at once, so the current
/// mode and the alternatives are recognizable without opening a menu.
class ThemeModeSelector extends StatelessWidget {
  const ThemeModeSelector({super.key, required this.settings});

  final AppSettings settings;

  @override
  Widget build(BuildContext context) {
    final AppLocalizations localizations = AppLocalizations.of(context);
    return Column(
      mainAxisSize: MainAxisSize.min,
      children: <Widget>[
        Text(localizations.themeModeLabel),
        const SizedBox(height: 8),
        SegmentedButton<ThemeMode>(
          segments: <ButtonSegment<ThemeMode>>[
            ButtonSegment<ThemeMode>(value: ThemeMode.system, label: Text(localizations.themeModeSystem)),
            ButtonSegment<ThemeMode>(value: ThemeMode.light, label: Text(localizations.themeModeLight)),
            ButtonSegment<ThemeMode>(value: ThemeMode.dark, label: Text(localizations.themeModeDark)),
          ],
          selected: <ThemeMode>{settings.themeMode},
          onSelectionChanged: (Set<ThemeMode> selection) => settings.setThemeMode(selection.single),
        ),
      ],
    );
  }
}
