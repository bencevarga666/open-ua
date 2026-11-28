import { describe } from 'vitest';
import { runFixtures } from './helpers';
import { iosFixtures } from './fixtures';

describe('D + in-app browser. iOS (fixtures 35-44, 84, 86-87)', () => {
  runFixtures(iosFixtures);
});
