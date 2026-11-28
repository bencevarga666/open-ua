import { describe } from 'vitest';
import { runFixtures } from './helpers';
import { desktopFixtures } from './fixtures';

describe('A. Desktop browsers (fixtures 1-7, 11, 15, 18, 89, 92-93)', () => {
  runFixtures(desktopFixtures);
});
