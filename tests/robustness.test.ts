import { describe, expect, test } from 'vitest';
import { parseUserAgent } from '../src/index';
import { runFixtures } from './helpers';
import { allFixtures, robustnessFixtures } from './fixtures';

describe('J. Edge cases / robustness (fixtures 73-81)', () => {
  runFixtures(robustnessFixtures);

  test('#78 result object is frozen', () => {
    const result = parseUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36');
    expect(Object.isFrozen(result)).toBe(true);
    expect(Object.isFrozen(result.browser)).toBe(true);
    expect(Object.isFrozen(result.engine)).toBe(true);
    expect(Object.isFrozen(result.os)).toBe(true);
    expect(Object.isFrozen(result.device)).toBe(true);
    expect(Object.isFrozen(result.bot)).toBe(true);
  });

  test('#79 result.ua echoes the input exactly for every fixture', () => {
    allFixtures.forEach((fixture) => {
      const result = parseUserAgent(fixture.ua);
      expect(result.ua).toBe(fixture.ua);
    });
  });

  test('#80 idempotence: parsing the same string twice yields deep-equal results', () => {
    allFixtures.forEach((fixture) => {
      const first = parseUserAgent(fixture.ua);
      const second = parseUserAgent(fixture.ua);
      expect(first).toEqual(second);
    });
  });
});
