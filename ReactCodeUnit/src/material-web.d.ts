import type { DetailedHTMLProps, HTMLAttributes } from 'react';

/**
 * The JSX-types of the elements of "@material/web" which this application uses.
 *
 * React renders custom elements without knowing their properties, so they are declared here. Only the properties which
 * the application really sets are declared. React sets a declared value as a property of the element if the element has
 * such a property, and it registers a lowercase "on<event>"-handler as listener of the event "<event>".
 */
type CustomElementProps<Properties> = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & Properties;

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'md-filled-button': CustomElementProps<object>;
      'md-chip-set': CustomElementProps<object>;
      'md-filter-chip': CustomElementProps<{ label: string; selected: boolean }>;
      'md-outlined-select': CustomElementProps<{ label: string; value: string; onchange: (event: Event) => void }>;
      'md-select-option': CustomElementProps<{ value: string; selected: boolean }>;
    }
  }
}
