import 'package:flutter/material.dart';

import '../l10n/app_localizations.dart';
import '../localization/culture_names.dart';
import 'app_settings.dart';
import 'culture_selection.dart';

/// Lets the user choose the culture of the in-app texts: "System" (follow the device) or one of the supported
/// cultures, listed by their readable names. Typing into the field filters the list.
class CultureSelector extends StatelessWidget {
  const CultureSelector({super.key, required this.settings});

  final AppSettings settings;

  @override
  Widget build(BuildContext context) {
    final AppLocalizations localizations = AppLocalizations.of(context);
    final List<DropdownMenuEntry<CultureSelection>> cultureEntries = AppLocalizations.supportedLocales
        .map((Locale culture) => DropdownMenuEntry<CultureSelection>(
              value: ChosenCulture(culture),
              label: cultureName(localizations, culture),
            ))
        .toList()
      ..sort((DropdownMenuEntry<CultureSelection> a, DropdownMenuEntry<CultureSelection> b) => a.label.compareTo(b.label));
    return DropdownMenu<CultureSelection>(
      // DropdownMenu keeps the label of its selected entry in its own state and does not refresh it when only the
      // labels change. The key recreates it whenever the displayed culture changes, so the label is always shown in
      // the current language.
      key: ValueKey<Locale>(Localizations.localeOf(context)),
      label: Text(localizations.cultureLabel),
      initialSelection: settings.culture,
      enableFilter: true,
      requestFocusOnTap: true,
      menuHeight: 320,
      dropdownMenuEntries: <DropdownMenuEntry<CultureSelection>>[
        DropdownMenuEntry<CultureSelection>(value: const SystemCulture(), label: localizations.cultureSystem),
        ...cultureEntries,
      ],
      onSelected: (CultureSelection? culture) {
        if (culture != null) {
          settings.setCulture(culture);
        }
      },
    );
  }
}
