package de.aniondev.javaapp;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertThrows;

import androidx.appcompat.app.AppCompatDelegate;

import org.junit.Test;

/**
 * Tests the mapping between the theme-modes and the night-modes of AppCompat.
 */
public class ThemeModeTests {

    @Test
    public void systemFollowsTheOperatingSystem() {
        assertEquals(AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM, ThemeMode.SYSTEM.getNightMode());
    }

    @Test
    public void lightIsNeverNight() {
        assertEquals(AppCompatDelegate.MODE_NIGHT_NO, ThemeMode.LIGHT.getNightMode());
    }

    @Test
    public void darkIsAlwaysNight() {
        assertEquals(AppCompatDelegate.MODE_NIGHT_YES, ThemeMode.DARK.getNightMode());
    }

    @Test
    public void everyThemeModeIsFoundByItsNightMode() {
        for (ThemeMode themeMode : ThemeMode.values()) {
            assertEquals(themeMode, ThemeMode.fromNightMode(themeMode.getNightMode()));
        }
    }

    @Test
    public void nightModeWithoutThemeModeIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> ThemeMode.fromNightMode(AppCompatDelegate.MODE_NIGHT_AUTO_BATTERY));
    }
}
