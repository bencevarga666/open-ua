import { expect, test } from 'vitest';
import { parseUserAgent } from '../src/index';
import type { ParsedUserAgent } from '../src/index';
import type { Expected, Fixture } from './fixtures';

const parse = (ua: string): ParsedUserAgent => parseUserAgent(ua);

// Asserts that parsing never throws, that result.ua echoes the input exactly
// (fixture 79 rule), and every expected field provided by the fixture.
export const expectParsed = (ua: string, expected: Expected): void => {
  expect(() => parse(ua)).not.toThrow();
  const result = parse(ua);

  expect(result.ua).toBe(ua);

  if (expected.browser !== undefined) {
    expect(result.browser).toEqual(expected.browser);
  }
  if (expected.engine !== undefined) {
    expect(result.engine).toEqual(expected.engine);
  }
  if (expected.os !== undefined) {
    expect(result.os).toEqual(expected.os);
  }
  if (expected.deviceType !== undefined) {
    expect(result.device.type).toBe(expected.deviceType);
  }
  if (expected.model !== undefined) {
    expect(result.device.model).toBe(expected.model);
  }
  if (expected.vendor !== undefined) {
    expect(result.device.vendor).toBe(expected.vendor);
  }
  if (expected.isBot !== undefined) {
    expect(result.bot.isBot).toBe(expected.isBot);
  }
  if (expected.botName !== undefined) {
    expect(result.bot.name).toBe(expected.botName);
  }
};

const label = (fixture: Fixture): string =>
  `#${fixture.id}${fixture.sub !== undefined ? ` (${fixture.sub})` : ''} ${fixture.ua.slice(0, 60)}${fixture.ua.length > 60 ? '...' : ''}`;

export const runFixtures = (fixtures: readonly Fixture[]): void => {
  fixtures.forEach((fixture) => {
    test(label(fixture), () => {
      expectParsed(fixture.ua, fixture.expected);
    });
  });
};
