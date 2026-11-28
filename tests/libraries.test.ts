import { describe } from 'vitest';
import { runFixtures } from './helpers';
import { libraryFixtures } from './fixtures';

describe('I. Non-browser clients (fixtures 68-72)', () => {
  runFixtures(libraryFixtures);
});
