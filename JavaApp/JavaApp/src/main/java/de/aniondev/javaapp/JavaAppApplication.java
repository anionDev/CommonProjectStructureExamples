package de.aniondev.javaapp;

import android.app.Application;

/**
 * The application of the app (registered in the manifest). It applies the theme-mode which the user chose before the first
 * page is created, so no page is shown in a different theme-mode first.
 */
public class JavaAppApplication extends Application {

    @Override
    public void onCreate() {
        super.onCreate();
        AppTheme.applySelected(this);
    }
}
