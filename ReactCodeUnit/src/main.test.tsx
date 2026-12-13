import { screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('main', () => {
  beforeEach(() => vi.resetModules());

  afterEach(() => document.body.replaceChildren());

  it('renders the application into the root-element', async () => {
    const rootElement = document.createElement('div');
    rootElement.id = 'root';
    document.body.append(rootElement);

    await import('./main');

    expect(await screen.findByRole('heading', { name: 'Hello World!' })).toBeDefined();
  });

  it('fails if the root-element does not exist', async () => {
    await expect(import('./main')).rejects.toThrow('The element with the id "root" does not exist.');
  });
});
