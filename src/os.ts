import type { Component } from './types';
import { appleVersion, capture, firstMatch, frozenComponent, nullComponent, type Rule } from './util';

// Windows NT build -> marketing version. Windows 11 is indistinguishable from
// Windows 10 in the UA string, so NT 10.0 always reports '10'.
const WINDOWS_NT_VERSIONS: readonly (readonly [string, string])[] = [
  ['10.0', '10'],
  ['6.3', '8.1'],
  ['6.2', '8'],
  ['6.1', '7'],
  ['6.0', 'Vista'],
  ['5.1', 'XP'],
];

const windowsNtVersion = (nt: string): string | null => {
  const row = WINDOWS_NT_VERSIONS.find(([key]) => key === nt);
  return row === undefined ? null : row[1];
};

const windowsPhone: Rule<Component> = (ua) => {
  const version = capture(/Windows Phone(?: OS)? ([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Windows Phone', version);
};

const windowsNt: Rule<Component> = (ua) => {
  const nt = capture(/Windows NT ([\d.]+)/, ua);
  return nt === null ? null : frozenComponent('Windows', windowsNtVersion(nt));
};

const ios: Rule<Component> = (ua) => {
  const raw = capture(/CPU (?:iPhone )?OS ([\d_]+)/, ua);
  return raw === null ? null : frozenComponent('iOS', appleVersion(raw));
};

const playStation: Rule<Component> = (ua) => {
  const gen = capture(/PlayStation (\d+)\//, ua);
  const version = capture(/PlayStation \d+\/([\d.]+)/, ua);
  return gen === null ? null : frozenComponent(`PlayStation ${gen}`, version);
};

const macIntel: Rule<Component> = (ua) => {
  if (!/Macintosh; Intel Mac OS X/.test(ua)) {
    return null;
  }
  const version = capture(/Macintosh; Intel Mac OS X ([\d_.]+)/, ua);
  return frozenComponent('macOS', version === null ? null : appleVersion(version));
};

const macPpc: Rule<Component> = (ua) => {
  const version = capture(/Macintosh; PPC Mac OS X ([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Mac OS X', version);
};

const android: Rule<Component> = (ua) => {
  const version = capture(/Android ([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Android', version);
};

const chromeOs: Rule<Component> = (ua) => {
  const version = capture(/CrOS \S+ ([\d.]+)/, ua);
  return version === null ? null : frozenComponent('ChromeOS', version);
};

const tizen: Rule<Component> = (ua) => {
  const version = capture(/Tizen ([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Tizen', version);
};

const webOs: Rule<Component> = (ua) =>
  /Web0S/.test(ua) ? frozenComponent('webOS', null) : null;

const roku: Rule<Component> = (ua) =>
  /Roku/.test(ua) ? frozenComponent('Roku OS', null) : null;

const linux: Rule<Component> = (ua) =>
  /\blinux\b/i.test(ua) ? frozenComponent('Linux', null) : null;

const firefoxOs: Rule<Component> = (ua) =>
  /Mobile;\s*rv:/.test(ua) ? frozenComponent('Firefox OS', null) : null;

const osRules: readonly Rule<Component>[] = [
  windowsPhone,
  windowsNt,
  ios,
  playStation,
  macIntel,
  macPpc,
  android,
  chromeOs,
  tizen,
  webOs,
  roku,
  linux,
  firefoxOs,
];

export const detectOs = (ua: string): Component => firstMatch(osRules, ua) ?? nullComponent();
