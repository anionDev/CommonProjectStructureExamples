import { describe, expect, it } from 'vitest';

// Separated from "main.test.tsx", because "main" can be imported only once per test-file (see there).
describe('main without root-element', () => {
  it('fails if the root-element does not exist', async () => {
    await expect(import('./main')).rejects.toThrow('The element with the id "root" does not exist.');
  });
});
