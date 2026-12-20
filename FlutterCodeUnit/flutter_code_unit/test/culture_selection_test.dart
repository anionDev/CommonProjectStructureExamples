import 'package:flutter/material.dart';
import 'package:flutter_code_unit/l10n/app_localizations.dart';
import 'package:flutter_code_unit/l10n/app_localizations_de.dart';
import 'package:flutter_code_unit/l10n/app_localizations_en.dart';
import 'package:flutter_code_unit/localization/culture_names.dart';
import 'package:flutter_code_unit/settings/app_settings.dart';
import 'package:flutter_test/flutter_test.dart';

import 'app_test_helper.dart';

const Locale _germanAustria = Locale('de', 'AT');

/// Opens the culture-selection, filters it by [filterText] and selects the entry named [cultureName].
Future<void> _selectCulture(WidgetTester tester, String filterText, String cultureName) async {
  await tester.tap(find.byType(TextField));
  await tester.pumpAndSettle();
  await tester.enterText(find.byType(TextField), filterText);
  await tester.pumpAndSettle();
  // DropdownMenu also builds its entries invisibly to measure its width, so only the visible entry is tapped.
  await tester.tap(find.widgetWithText(MenuItemButton, cultureName).hitTestable());
  await tester.pumpAndSettle();
}

void main() {
  tearDown(() {
    TestWidgetsFlutterBinding.instance.platformDispatcher.clearLocalesTestValue();
  });

  testWidgets('selecting a culture shows the texts of this culture and persists it', (WidgetTester tester) async {
    final preferences = await pumpApp(tester, <String, Object>{});

    await _selectCulture(tester, 'Austria', 'German (Austria)');

    expect(Localizations.localeOf(pageContext(tester)), _germanAustria);
    expect(AppLocalizations.of(pageContext(tester)), isA<AppLocalizationsDeAt>());
    expect(find.text(AppLocalizationsDeAt().helloWorld), findsOneWidget);
    expect(preferences.getString(AppSettings.cultureKey), 'de-AT');
  });

  testWidgets('a persisted culture is restored at the start', (WidgetTester tester) async {
    await pumpApp(tester, <String, Object>{AppSettings.cultureKey: 'de-AT'});

    expect(Localizations.localeOf(pageContext(tester)), _germanAustria);
    expect(find.widgetWithText(TextField, cultureName(AppLocalizationsDeAt(), _germanAustria)), findsOneWidget);
  });

  testWidgets('selecting "System" follows the device-culture and removes the persisted culture',
      (WidgetTester tester) async {
    tester.platformDispatcher.localesTestValue = <Locale>[const Locale('de', 'CH')];
    final preferences = await pumpApp(tester, <String, Object>{AppSettings.cultureKey: 'fr'});
    final String systemOption = AppLocalizations.of(pageContext(tester)).cultureSystem;

    await _selectCulture(tester, systemOption, systemOption);

    expect(Localizations.localeOf(pageContext(tester)), const Locale('de', 'CH'));
    expect(preferences.containsKey(AppSettings.cultureKey), isFalse);
  });

  testWidgets('without a persisted culture the device-culture is used', (WidgetTester tester) async {
    tester.platformDispatcher.localesTestValue = <Locale>[_germanAustria];

    await pumpApp(tester, <String, Object>{});

    expect(Localizations.localeOf(pageContext(tester)), _germanAustria);
  });

  testWidgets('a device-culture which is not available falls back to its language', (WidgetTester tester) async {
    tester.platformDispatcher.localesTestValue = <Locale>[const Locale('de', 'LI')];

    await pumpApp(tester, <String, Object>{});

    expect(Localizations.localeOf(pageContext(tester)), const Locale('de'));
  });

  testWidgets('a device-culture whose language is not available falls back to "en"', (WidgetTester tester) async {
    tester.platformDispatcher.localesTestValue = <Locale>[const Locale('xx', 'YY')];

    await pumpApp(tester, <String, Object>{});

    expect(Localizations.localeOf(pageContext(tester)), const Locale('en'));
  });

  testWidgets('a culture without framework-texts shows the framework-texts in "en"', (WidgetTester tester) async {
    await pumpApp(tester, <String, Object>{AppSettings.cultureKey: 'ay'});

    expect(Localizations.localeOf(pageContext(tester)), const Locale('ay'));
    expect(MaterialLocalizations.of(pageContext(tester)).backButtonTooltip, 'Back');
  });

  test('a text which is not available in a culture is taken from its language', () {
    // The generated class of a culture inherits from the class of its language, so every text which the arb-file of
    // a culture does not contain is taken from its language. The stage "en" is ensured by the translation-files
    // themselves: CommonTasks.py fills every untranslated text of a language with the text of "en" (and every
    // untranslated text of a culture with the text of its language).
    expect(AppLocalizationsDeAt(), isA<AppLocalizationsDe>());
    expect(lookupAppLocalizations(const Locale('de', 'LI')).runtimeType, AppLocalizationsDe);
  });

  test('every supported culture has a readable name', () {
    for (final Locale culture in AppLocalizations.supportedLocales) {
      expect(cultureName(AppLocalizationsEn(), culture), isNotEmpty, reason: culture.toLanguageTag());
    }
  });

  test('"en" is the fallback-language and every culture has its language', () {
    const List<Locale> cultures = AppLocalizations.supportedLocales;
    expect(cultures.first, const Locale('en'));
    for (final Locale culture in cultures) {
      expect(cultures, contains(Locale(culture.languageCode)), reason: culture.toLanguageTag());
    }
  });
}
