package de.aniondev.javaapp;

import android.content.Context;
import android.content.SharedPreferences;

import androidx.appcompat.app.AppCompatDelegate;

/**
 * The theme-mode of the user-interface, which the user chooses on the page of the app. The choice is stored in the
 * SharedPreferences of the app, because unlike the language (see AppCulture) AppCompat does not store the night-mode
 * itself. It has to be applied again at every start of the app before the first page is shown, which
 * {@link JavaAppApplication} does.
 */
public final class AppTheme {

    /**
     * The theme-mode which is used as long as the user has not chosen one.
     */
    public static final ThemeMode DEFAULT = ThemeMode.SYSTEM;

    private static final String PREFERENCES_NAME = "theme";

    private static final String THEME_MODE_KEY = "theme_mode";

    private AppTheme() {
    }

    /**
     * @return The theme-mode which the user chose, or {@link #DEFAULT} if the user has not chosen one yet.
     */
    public static ThemeMode getSelected(Context context) {
        String name = getPreferences(context).getString(THEME_MODE_KEY, DEFAULT.name());
        return ThemeMode.valueOf(name);
    }

    /**
     * Stores the given theme-mode and applies it to the app. The open pages are created again, so they show the palette of
     * the theme-mode.
     */
    public static void select(Context context, ThemeMode themeMode) {
        getPreferences(context).edit().putString(THEME_MODE_KEY, themeMode.name()).apply();
        AppCompatDelegate.setDefaultNightMode(themeMode.getNightMode());
    }

    /**
     * Applies the stored theme-mode to the app. Is meant to be called when the app starts, before the first page is shown,
     * so the page is shown in the chosen theme-mode at once.
     */
    public static void applySelected(Context context) {
        AppCompatDelegate.setDefaultNightMode(getSelected(context).getNightMode());
    }

    private static SharedPreferences getPreferences(Context context) {
        return context.getSharedPreferences(PREFERENCES_NAME, Context.MODE_PRIVATE);
    }
}
