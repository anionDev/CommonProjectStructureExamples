package de.aniondev.javaapp;

import android.os.Bundle;
import android.widget.Button;
import android.widget.TextView;

import androidx.appcompat.app.AppCompatActivity;

import com.google.android.material.button.MaterialButtonToggleGroup;
import com.google.android.material.dialog.MaterialAlertDialogBuilder;

import java.util.Locale;

/**
 * The only page of the app: it shows the greeting and lets the user choose the theme-mode and the language.
 */
public class MainActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        TextView greetingText = findViewById(R.id.greeting_text);
        greetingText.setText(Greeting.create(getString(R.string.greeting), getString(R.string.greeting_name)));
        showThemeMode();
        showLanguage();
    }

    private void showThemeMode() {
        MaterialButtonToggleGroup themeModeGroup = findViewById(R.id.theme_mode_group);
        // The selected button is checked before the listener is added, so showing the current choice does not select it again.
        themeModeGroup.check(getButtonId(AppTheme.getSelected(this)));
        themeModeGroup.addOnButtonCheckedListener((group, buttonId, isChecked) -> {
            if (isChecked) {
                AppTheme.select(this, getThemeMode(buttonId));
            }
        });
    }

    private static int getButtonId(ThemeMode themeMode) {
        return switch (themeMode) {
            case SYSTEM -> R.id.theme_mode_system_button;
            case LIGHT -> R.id.theme_mode_light_button;
            case DARK -> R.id.theme_mode_dark_button;
        };
    }

    private static ThemeMode getThemeMode(int buttonId) {
        for (ThemeMode themeMode : ThemeMode.values()) {
            if (getButtonId(themeMode) == buttonId) {
                return themeMode;
            }
        }
        throw new IllegalArgumentException("No theme-mode belongs to the button " + buttonId + ".");
    }

    private void showLanguage() {
        Button languageButton = findViewById(R.id.language_button);
        String languageTag = AppCulture.getSelected();
        languageButton.setText(languageTag.equals(AppCulture.SYSTEM) ? getString(R.string.language_system) : AppCulture.getDisplayName(languageTag));
        languageButton.setOnClickListener(view -> chooseLanguage());
    }

    private void chooseLanguage() {
        String[] availableCultures = getResources().getStringArray(R.array.available_cultures);
        String[] languageTags = new String[availableCultures.length + 1];
        String[] names = new String[availableCultures.length + 1];
        languageTags[0] = AppCulture.SYSTEM;
        names[0] = getString(R.string.language_system);
        int selected = 0;
        Locale selectedLocale = Locale.forLanguageTag(AppCulture.getSelected());
        for (int index = 0; index < availableCultures.length; index++) {
            languageTags[index + 1] = availableCultures[index];
            names[index + 1] = AppCulture.getDisplayName(availableCultures[index]);
            if (Locale.forLanguageTag(availableCultures[index]).equals(selectedLocale)) {
                selected = index + 1;
            }
        }
        new MaterialAlertDialogBuilder(this)
                .setTitle(R.string.language)
                .setSingleChoiceItems(names, selected, (dialog, which) -> {
                    dialog.dismiss();
                    AppCulture.select(languageTags[which]);
                })
                .setNegativeButton(android.R.string.cancel, null)
                .show();
    }
}
