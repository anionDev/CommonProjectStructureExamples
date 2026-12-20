package de.aniondev.javaapp;

import static org.junit.Assert.assertEquals;

import android.content.Context;

import androidx.appcompat.app.AppCompatDelegate;

import org.junit.After;
import org.junit.Before;
import org.junit.Test;
import org.junit.runner.RunWith;
import org.robolectric.RobolectricTestRunner;
import org.robolectric.RuntimeEnvironment;
import org.robolectric.annotation.Config;

/**
 * Tests that the chosen theme-mode is stored and applied.
 */
@RunWith(RobolectricTestRunner.class)
@Config(sdk = 36)
public class AppThemeTests {

    private Context context;

    @Before
    public void startWithoutChoice() {
        context = RuntimeEnvironment.getApplication();
        context.getSharedPreferences("theme", Context.MODE_PRIVATE).edit().clear().commit();
        AppCompatDelegate.setDefaultNightMode(AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM);
    }

    @After
    public void followTheOperatingSystemAgain() {
        AppCompatDelegate.setDefaultNightMode(AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM);
    }

    @Test
    public void systemIsTheDefault() {
        assertEquals(ThemeMode.SYSTEM, AppTheme.DEFAULT);
        assertEquals(AppTheme.DEFAULT, AppTheme.getSelected(context));
    }

    @Test
    public void everyChosenThemeModeIsStored() {
        for (ThemeMode themeMode : ThemeMode.values()) {
            AppTheme.select(context, themeMode);

            assertEquals(themeMode, AppTheme.getSelected(context));
        }
    }

    @Test
    public void chosenThemeModeIsApplied() {
        AppTheme.select(context, ThemeMode.DARK);

        assertEquals(AppCompatDelegate.MODE_NIGHT_YES, AppCompatDelegate.getDefaultNightMode());
    }

    @Test
    public void storedThemeModeIsAppliedAtTheStart() {
        AppTheme.select(context, ThemeMode.LIGHT);
        AppCompatDelegate.setDefaultNightMode(AppCompatDelegate.MODE_NIGHT_FOLLOW_SYSTEM);

        AppTheme.applySelected(context);

        assertEquals(AppCompatDelegate.MODE_NIGHT_NO, AppCompatDelegate.getDefaultNightMode());
    }
}
