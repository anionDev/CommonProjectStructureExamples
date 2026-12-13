package de.aniondev.javaapp;

import android.app.Activity;
import android.os.Bundle;
import android.widget.TextView;

/**
 * The only page of the app: it shows the greeting.
 */
public class MainActivity extends Activity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_main);
        TextView greetingText = findViewById(R.id.greeting_text);
        greetingText.setText(Greeting.create("World"));
    }
}
