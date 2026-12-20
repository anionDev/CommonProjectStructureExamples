import 'package:flutter/widgets.dart';

/// The culture the user has chosen for the in-app texts.
///
/// This is either [SystemCulture] (follow the culture of the device) or [ChosenCulture] (one specific culture of
/// `AppLocalizations.supportedLocales`). A dedicated type instead of a nullable [Locale] makes the "follow the
/// device"-option an explicit value which a selection-widget can offer and compare like every other option.
sealed class CultureSelection {
  const CultureSelection();

  /// The locale which is passed to `MaterialApp.locale`: null lets Flutter resolve the device-culture against the
  /// supported cultures.
  Locale? get locale;
}

/// Follow the culture of the device.
final class SystemCulture extends CultureSelection {
  const SystemCulture();

  @override
  Locale? get locale => null;

  @override
  bool operator ==(Object other) => other is SystemCulture;

  @override
  int get hashCode => (SystemCulture).hashCode;
}

/// Use one specific culture, independent of the culture of the device.
final class ChosenCulture extends CultureSelection {
  const ChosenCulture(this.culture);

  final Locale culture;

  @override
  Locale get locale => culture;

  @override
  bool operator ==(Object other) => other is ChosenCulture && other.culture == culture;

  @override
  int get hashCode => culture.hashCode;
}
