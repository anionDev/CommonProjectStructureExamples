package de.aniondev.javaapp;

/**
 * Creates the greeting the app shows. It does not depend on the android-framework, so it is testable with a jvm-unit-test.
 * The texts are passed in, because they are text-resources of the app which are shown in the language the user chose.
 */
public final class Greeting {

    private Greeting() {
    }

    /**
     * @param format The format of the greeting, which contains the placeholder "%1$s" for the name, for example
     *               "Hello %1$s!" (the text-resource "greeting").
     * @param name   The name of the one who is greeted, for example "World".
     * @return The greeting for the given name, for example "Hello World!".
     */
    public static String create(String format, String name) {
        if (name == null || name.isBlank()) {
            throw new IllegalArgumentException("The name must not be empty.");
        }
        return String.format(format, name.strip());
    }
}
