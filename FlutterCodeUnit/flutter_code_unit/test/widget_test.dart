import 'package:flutter_test/flutter_test.dart';

import 'app_test_helper.dart';

void main() {
  testWidgets('shows the hello-world-greeting', (WidgetTester tester) async {
    await pumpApp(tester, <String, Object>{});

    expect(find.text('Hello, World!'), findsOneWidget);
  });
}
