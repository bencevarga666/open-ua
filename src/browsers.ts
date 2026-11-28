import type { Component } from './types';
import { capture, firstMatch, frozenComponent, nullComponent, type Rule } from './util';

// Priority list: the most specific product token wins over more generic ones
// (SamsungBrowser/Silk beat a trailing Chrome token, Edge/OPR beat Chrome,
// WebView beats everything on Android `; wv)` comments).
const webView: Rule<Component> = (ua) => {
  if (!/;\s*wv\)/.test(ua)) {
    return null;
  }
  const version = capture(/Chrome\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Android WebView', version);
};

const facebook: Rule<Component> = (ua) => {
  const version = capture(/FBAV\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Facebook', version);
};

const edge: Rule<Component> = (ua) => {
  const version = capture(/Edg(?:A|iOS|e)?\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Edge', version);
};

const operaNew: Rule<Component> = (ua) => {
  const version = capture(/OPR\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Opera', version);
};

const seaMonkey: Rule<Component> = (ua) => {
  const version = capture(/SeaMonkey\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('SeaMonkey', version);
};

const samsungInternet: Rule<Component> = (ua) => {
  const version = capture(/SamsungBrowser\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Samsung Internet', version);
};

const silk: Rule<Component> = (ua) => {
  const version = capture(/Silk\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Amazon Silk', version);
};

const focus: Rule<Component> = (ua) => {
  const version = capture(/Focus\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Firefox Focus', version);
};

const opera: Rule<Component> = (ua) => {
  if (!/\bOpera\b/.test(ua)) {
    return null;
  }
  // Opera froze the product token at 9.80; the Version/ comment carries the
  // real version when present.
  const version = capture(/Version\/([\d.]+)/, ua) ?? capture(/Opera\/([\d.]+)/, ua);
  return frozenComponent('Opera', version);
};

const nintendoBrowser: Rule<Component> = (ua) => {
  const version = capture(/NintendoBrowser\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Nintendo Browser', version);
};

const oculusBrowser: Rule<Component> = (ua) => {
  const version = capture(/OculusBrowser\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Oculus Browser', version);
};

const qtWebEngine: Rule<Component> = (ua) => {
  const version = capture(/QtWebEngine\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('QtWebEngine', version);
};

const chromeIos: Rule<Component> = (ua) => {
  const version = capture(/CriOS\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Chrome', version);
};

const firefoxIos: Rule<Component> = (ua) => {
  const version = capture(/FxiOS\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Firefox', version);
};

const chrome: Rule<Component> = (ua) => {
  const version = capture(/Chrome\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Chrome', version);
};

const internetExplorer: Rule<Component> = (ua) => {
  if (!/Trident\//.test(ua)) {
    return null;
  }
  return frozenComponent('Internet Explorer', capture(/rv:([\d.]+)/, ua));
};

const firefox: Rule<Component> = (ua) => {
  const version = capture(/Firefox\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Firefox', version);
};

const safari: Rule<Component> = (ua) => {
  if (!/Safari/.test(ua)) {
    return null;
  }
  const version = capture(/Version\/([\d.]+)/, ua);
  // `Version/4.0` is the generic Android WebView marker, not a real Safari
  // version (old WebViews report it next to a bare `Mobile Safari` token).
  return frozenComponent('Safari', version === null || version === '4.0' ? null : version);
};

const browserRules: readonly Rule<Component>[] = [
  webView,
  facebook,
  edge,
  operaNew,
  seaMonkey,
  samsungInternet,
  silk,
  focus,
  opera,
  nintendoBrowser,
  oculusBrowser,
  qtWebEngine,
  chromeIos,
  firefoxIos,
  chrome,
  internetExplorer,
  firefox,
  safari,
];

export const detectBrowser = (ua: string, isBot: boolean, osName: string | null): Component => {
  // Identified bots are not reported as browsers, even when they carry Chrome
  // tokens (Googlebot smartphone, bingbot).
  if (isBot) {
    return nullComponent();
  }
  const matched = firstMatch(browserRules, ua);
  if (matched !== null) {
    return matched;
  }
  // iOS in-app WebViews report no browser product token at all; AppleWebKit on
  // iOS without any other browser token is Safari with an unknown version.
  if (osName === 'iOS' && /AppleWebKit\//.test(ua)) {
    return frozenComponent('Safari', null);
  }
  return nullComponent();
};
