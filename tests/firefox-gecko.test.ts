import { describe } from 'vitest';
import { runFixtures } from './helpers';
import { firefoxGeckoFixtures } from './fixtures';

describe('C + MDN Gecko forms (fixtures 8-10, 12-14, 16-17, 30-34, 85)', () => {
  runFixtures(firefoxGeckoFixtures);
});
