// Prepares the test-environment jsdom for the elements of "@material/web".
//
// The form-associated elements (for example "md-outlined-select") report their value and their validity to the form
// through "ElementInternals". jsdom implements only the accessibility-part of "ElementInternals", so the missing
// methods are added here as methods which do nothing. This affects only the tests: every browser implements them.
// The unit-tests do not test forms, so they do not depend on what these methods would do.
const elementInternalsPrototype = ElementInternals.prototype as Partial<ElementInternals>;
elementInternalsPrototype.setFormValue ??= () => undefined;
elementInternalsPrototype.setValidity ??= () => undefined;
