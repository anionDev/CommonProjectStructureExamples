import 'package:flutter/widgets.dart';
import 'package:flutter_code_unit/hello_world_page.dart';
import 'package:flutter_code_unit/main.dart';
import 'package:flutter_code_unit/settings/app_settings.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:shared_preferences/shared_preferences.dart';

/// Starts the application like main() does, with [persistedValues] as the content of the persisted settings, and
/// returns the preferences, so that a test can check what the application persists.
Future<SharedPreferences> pumpApp(WidgetTester tester, Map<String, Object> persistedValues) async {
  SharedPreferences.setMockInitialValues(persistedValues);
  final SharedPreferences preferences = await SharedPreferences.getInstance();
  await tester.pumpWidget(MyApp(settings: AppSettings(preferences)));
  await tester.pumpAndSettle();
  return preferences;
}

/// The context of the page, to read the culture and the theme which are applied to it.
BuildContext pageContext(WidgetTester tester) => tester.element(find.byType(HelloWorldPage));
