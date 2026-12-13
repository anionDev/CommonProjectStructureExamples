import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { App } from './App';

describe('App', () => {
  afterEach(cleanup);

  it('shows the greeting', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe('Hello World!');
  });

  it('counts the clicks on the button', () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button'));

    expect(screen.getByRole('button').textContent).toBe('Clicked 1 times');
  });
});
