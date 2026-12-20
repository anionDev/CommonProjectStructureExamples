import 'package:flutter/material.dart';
import 'package:flutter_code_unit/l10n/app_localizations.dart';
import 'package:flutter_code_unit/settings/app_settings.dart';
import 'package:flutter_test/flutter_test.dart';

import 'app_test_helper.dart';

/// The segment of the theme-mode-selection which shows [text].
Finder _segment(String text) => find.descendant(of: find.byType(SegmentedButton<ThemeMode>), matching: find.text(text));

void main() {
  tearDown(() {
    TestWidgetsFlutterBinding.instance.platformDispatcher.clearPlatformBrightnessTestValue();
  });

  testWidgets('offers all three theme-modes at once and follows the device by default', (WidgetTester tester) async {
    tester.platformDispatcher.platformBrightnessTestValue = Brightness.dark;

    await pumpApp(tester, <String, Object>{});

    final AppLocalizations localizations = AppLocalizations.of(pageContext(tester));
    expect(_segment(localizations.themeModeSystem), findsOneWidget);
    expect(_segment(localizations.themeModeLight), findsOneWidget);
    expect(_segment(localizations.themeModeDark), findsOneWidget);
    expect(Theme.of(pageContext(tester)).brightness, Brightness.dark);
  });

  testWidgets('selecting a theme-mode applies and persists it', (WidgetTester tester) async {
    tester.platformDispatcher.platformBrightnessTestValue = Brightness.light;
    final preferences = await pumpApp(tester, <String, Object>{});

    await tester.tap(_segment(AppLocalizations.of(pageContext(tester)).themeModeDark));
    await tester.pumpAndSettle();

    expect(Theme.of(pageContext(tester)).brightness, Brightness.dark);
    expect(preferences.getString(AppSettings.themeModeKey), 'dark');
  });

  testWidgets('a persisted theme-mode is restored at the start', (WidgetTester tester) async {
    tester.platformDispatcher.platformBrightnessTestValue = Brightness.dark;

    await pumpApp(tester, <String, Object>{AppSettings.themeModeKey: 'light'});

    expect(Theme.of(pageContext(tester)).brightness, Brightness.light);
    final SegmentedButton<ThemeMode> selector =
        tester.widget<SegmentedButton<ThemeMode>>(find.byType(SegmentedButton<ThemeMode>));
    expect(selector.selected, <ThemeMode>{ThemeMode.light});
  });
}
