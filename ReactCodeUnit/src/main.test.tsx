import { screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockMatchMedia } from './test-support';

// "main" can be imported only once per test-file, because the elements of "@material/web" which it imports can be
// registered only once per page. The case of a missing root-element is tested in "main-without-root.test.tsx".
describe('main', () => {
  beforeEach(() => {
    localStorage.clear();
    mockMatchMedia(false);
  });

  afterEach(() => {
    document.body.replaceChildren();
    vi.unstubAllGlobals();
  });

  it('renders the application into the root-element', async () => {
    const rootElement = document.createElement('div');
    rootElement.id = 'root';
    document.body.append(rootElement);

    await import('./main');

    expect(await screen.findByRole('heading', { name: 'Hello World!' })).toBeDefined();
  });
});
