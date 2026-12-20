package de.aniondev.javaapp;

import static org.junit.Assert.assertEquals;
import static org.junit.Assert.assertThrows;

import org.junit.Test;

/**
 * Tests the greeting the app shows.
 */
public class GreetingTests {

    private static final String FORMAT = "Hello %1$s!";

    @Test
    public void greetingContainsTheName() {
        assertEquals("Hello World!", Greeting.create(FORMAT, "World"));
    }

    @Test
    public void whitespaceAroundTheNameIsRemoved() {
        assertEquals("Hello World!", Greeting.create(FORMAT, "  World "));
    }

    @Test
    public void emptyNameIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> Greeting.create(FORMAT, " "));
    }

    @Test
    public void missingNameIsRejected() {
        assertThrows(IllegalArgumentException.class, () -> Greeting.create(FORMAT, null));
    }
}
