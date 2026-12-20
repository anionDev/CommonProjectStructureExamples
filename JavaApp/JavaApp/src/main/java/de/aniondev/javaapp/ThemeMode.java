package de.aniondev.javaapp;

import androidx.appcompat.app.AppCompatDelegate;

/**
 * The theme-modes the user can choose between. Each one stands for one night-mode of AppCompat, which selects the palette
 * ("values/colors.xml" for light-mode, "values-night/colors.xml" for dark-mode) the theme of the app uses.
 */
public enum ThemeMode {

    /**
     * Follows the theme-mode of the operating-system.
     */
    SYSTEM(AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM),

    /**
     * Always uses the light-mode.
     */
    LIGHT(AppCompatDelegate.MODE_NIGHT_NO),

    /**
     * Always uses the dark-mode.
     */
    DARK(AppCompatDelegate.MODE_NIGHT_YES);

    private final int nightMode;

    ThemeMode(int nightMode) {
        this.nightMode = nightMode;
    }

    /**
     * @return The night-mode of AppCompat (see {@link AppCompatDelegate#setDefaultNightMode(int)}) which applies this
     *         theme-mode.
     */
    public int getNightMode() {
        return nightMode;
    }

    /**
     * @param nightMode One of the night-modes of AppCompat which a theme-mode stands for.
     * @return The theme-mode which the given night-mode applies.
     * @throws IllegalArgumentException If no theme-mode stands for the given night-mode (for example
     *                                  {@link AppCompatDelegate#MODE_NIGHT_AUTO_BATTERY}).
     */
    public static ThemeMode fromNightMode(int nightMode) {
        for (ThemeMode themeMode : values()) {
            if (themeMode.nightMode == nightMode) {
                return themeMode;
            }
        }
        throw new IllegalArgumentException("No theme-mode stands for the night-mode " + nightMode + ".");
    }
}
