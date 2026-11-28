import type { Component, DeviceType, ParsedUserAgent } from './types';
import { detectBot } from './bots';
import { detectBrowser } from './browsers';
import { detectDeviceType, detectModel } from './devices';
import { detectEngine } from './engines';
import { detectOs } from './os';
import { nullComponent } from './util';

export type { Component, DeviceType, ParsedUserAgent };

const buildResult = (ua: string): ParsedUserAgent => {
  const bot = detectBot(ua);
  const os = detectOs(ua);
  const engine = detectEngine(ua);
  const browser = detectBrowser(ua, bot.isBot, os.name);
  const { model, vendor } = detectModel(ua);
  const type = detectDeviceType(ua, os.name, model);
  return Object.freeze({
    ua,
    browser,
    engine,
    os,
    device: Object.freeze({ type, model, vendor }),
    bot,
  });
};

const fallbackResult = (ua: string): ParsedUserAgent =>
  Object.freeze({
    ua,
    browser: nullComponent(),
    engine: nullComponent(),
    os: nullComponent(),
    device: Object.freeze({ type: null, model: null, vendor: null }),
    bot: Object.freeze({ isBot: false, name: null }),
  });

// Pure: string in, frozen result out. Never throws on any input.
export const parseUserAgent = (input: string): ParsedUserAgent => {
  const ua = typeof input === 'string' ? input : '';
  try {
    return buildResult(ua);
  } catch {
    return fallbackResult(ua);
  }
};
