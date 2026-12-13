package de.aniondev.javaapp;

/**
 * Creates the greeting the app shows. It does not depend on the android-framework, so it is testable with a jvm-unit-test.
 */
public final class Greeting {

    private Greeting() {
    }

    /**
     * @param name The name of the one who is greeted, for example "World".
     * @return The greeting for the given name, for example "Hello World!".
     */
    public static String create(String name) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("The name must not be empty.");
        }
        return "Hello " + name.strip() + "!";
    }
}
