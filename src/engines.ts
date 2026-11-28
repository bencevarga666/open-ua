import type { Component } from './types';
import { capture, firstMatch, frozenComponent, nullComponent, type Rule } from './util';

// Specific engine tokens match first; the generic AppleWebKit-based rows apply
// only when no specific token matched (QtWebEngine/EdgeHTML must not become Blink).
const qtWebEngine: Rule<Component> = (ua) => {
  const version = capture(/QtWebEngine\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('QtWebEngine', version);
};

const netFront: Rule<Component> = (ua) => {
  if (!/NintendoBrowser/.test(ua)) {
    return null;
  }
  const version = capture(/(?:^|;| )NF\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('NetFront', version);
};

const trident: Rule<Component> = (ua) => {
  const version = capture(/Trident\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Trident', version);
};

const edgeHtml: Rule<Component> = (ua) => {
  if (!/Xbox/.test(ua)) {
    return null;
  }
  const version = capture(/Edge\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('EdgeHTML', version);
};

const presto: Rule<Component> = (ua) => {
  const version = capture(/Presto\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Presto', version);
};

const gecko: Rule<Component> = (ua) => {
  if (!/Gecko\/[\d.]+/.test(ua)) {
    return null;
  }
  const version = capture(/rv:([\d.]+)/, ua) ?? capture(/Gecko\/([\d.]+)/, ua);
  return frozenComponent('Gecko', version);
};

const blink: Rule<Component> = (ua) => {
  if (!/AppleWebKit\//.test(ua)) {
    return null;
  }
  const version = capture(/Chrome\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('Blink', version);
};

const webKit: Rule<Component> = (ua) => {
  const version = capture(/AppleWebKit\/([\d.]+)/, ua);
  return version === null ? null : frozenComponent('WebKit', version);
};

const engineRules: readonly Rule<Component>[] = [
  qtWebEngine,
  netFront,
  trident,
  edgeHtml,
  presto,
  gecko,
  blink,
  webKit,
];

export const detectEngine = (ua: string): Component => firstMatch(engineRules, ua) ?? nullComponent();
