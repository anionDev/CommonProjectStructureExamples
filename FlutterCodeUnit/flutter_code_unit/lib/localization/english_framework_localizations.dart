import 'package:flutter/cupertino.dart';
import 'package:flutter/material.dart';
import 'package:flutter_localizations/flutter_localizations.dart';

/// The delegates which provide the english texts of the Material- and the Cupertino-library (for example tooltips
/// and labels of the framework's own widgets) for every culture which flutter_localizations does not translate.
///
/// Why: the cultures of this application are ScriptCollection's common UI-languages (see Other/CommonTasks.py),
/// which contain languages like "ay" (Aymara) for which `GlobalMaterialLocalizations`/`GlobalCupertinoLocalizations`
/// have no texts. Without a `MaterialLocalizations` the Material-widgets cannot be built at all for such a culture.
/// The translation-specification demands that a text which is not available in a culture nor in its language is
/// displayed in the fallback-language "en", and these delegates apply exactly this rule to the framework's texts.
///
/// They must be listed after `AppLocalizations.localizationsDelegates`; each of them supports only the cultures the
/// corresponding global delegate does not support, so the translated framework-texts are always preferred.
const List<LocalizationsDelegate<dynamic>> englishFrameworkLocalizationsDelegates = <LocalizationsDelegate<dynamic>>[
  _EnglishMaterialLocalizationsDelegate(),
  _EnglishCupertinoLocalizationsDelegate(),
];

const Locale _fallbackLanguage = Locale('en');

class _EnglishMaterialLocalizationsDelegate extends LocalizationsDelegate<MaterialLocalizations> {
  const _EnglishMaterialLocalizationsDelegate();

  @override
  bool isSupported(Locale locale) => !GlobalMaterialLocalizations.delegate.isSupported(locale);

  @override
  Future<MaterialLocalizations> load(Locale locale) => GlobalMaterialLocalizations.delegate.load(_fallbackLanguage);

  @override
  bool shouldReload(_EnglishMaterialLocalizationsDelegate old) => false;
}

class _EnglishCupertinoLocalizationsDelegate extends LocalizationsDelegate<CupertinoLocalizations> {
  const _EnglishCupertinoLocalizationsDelegate();

  @override
  bool isSupported(Locale locale) => !GlobalCupertinoLocalizations.delegate.isSupported(locale);

  @override
  Future<CupertinoLocalizations> load(Locale locale) => GlobalCupertinoLocalizations.delegate.load(_fallbackLanguage);

  @override
  bool shouldReload(_EnglishCupertinoLocalizationsDelegate old) => false;
}
