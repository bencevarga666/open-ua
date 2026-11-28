import type { DeviceModel, DeviceType } from './types';
import { capture, firstMatch } from './util';

// Known non-browser HTTP client product tokens (curl, Wget, okhttp, ...).
// Dalvik is deliberately absent: it resolves through the Android phone rules.
const LIBRARY_PRODUCTS: readonly string[] = [
  'curl',
  'Wget',
  'okhttp',
  'Python-urllib',
  'PostmanRuntime',
];

const isLibraryClient = (ua: string): boolean => {
  const product = capture(/^([A-Za-z][\w-]*)\//, ua);
  return product !== null && LIBRARY_PRODUCTS.includes(product);
};

// A model candidate is the free-form device token following the Android or
// Tizen version segment in a platform comment. Locales, form-factor markers
// and the UA-reduction placeholder `K` are not models.
const isModelToken = (token: string): boolean =>
  token !== '' &&
  token !== 'K' &&
  !/^[a-z]{2}(?:-[a-z]{2})?$/i.test(token) &&
  !/^(?:Mobile|Tablet|wv|U)$/.test(token) &&
  !/^rv:/.test(token);

const commentModel = (ua: string): string | null => {
  const comments = ua.match(/\([^)]*\)/g) ?? [];
  const candidates = comments.flatMap((comment) => {
    const segments = comment.slice(1, -1).split(';').map((segment) => segment.trim());
    const idx = segments.findIndex(
      (segment) => /^Android [\d.]+$/.test(segment) || /^Tizen [\d.]+$/.test(segment),
    );
    if (idx === -1 || idx + 1 >= segments.length) {
      return [];
    }
    const candidate = segments[idx + 1].split(' Build/')[0].trim();
    return isModelToken(candidate) ? [candidate] : [];
  });
  return candidates.length === 0 ? null : candidates[0] ?? null;
};

const VENDORS: readonly (readonly [RegExp, string])[] = [
  [/^SM-|^GT-|Family Hub/, 'Samsung'],
  [/^Pixel|^Nexus/, 'Google'],
  [/^moto/, 'Motorola'],
  [/^K[A-Z]|^KF|^AFT|^AE/, 'Amazon'],
  [/^\d+[A-Z]{2}\d/, 'Xiaomi'],
  [/^ABR|^NDL/, 'Honor'],
  [/^AGS/, 'Huawei'],
  [/^TB-|^Lenovo/, 'Lenovo'],
  [/^Retroid/, 'Retroid'],
];

const vendorOf = (model: string): string | null => {
  const row = VENDORS.find(([pattern]) => pattern.test(model));
  return row === undefined ? null : row[1];
};

type ModelRule = (ua: string) => DeviceModel | null;

const fixedModel = (re: RegExp, vendor: string): ModelRule => (ua) => {
  const model = capture(re, ua);
  return model === null ? null : Object.freeze({ model, vendor });
};

const appleModel = (token: string): ModelRule => (ua) =>
  ua.includes(token) ? Object.freeze({ model: token, vendor: 'Apple' }) : null;

const koboModel: ModelRule = (ua) => {
  const word = capture(/\(Kobo ([A-Za-z]+)/, ua);
  return word === null ? null : Object.freeze({ model: `Kobo ${word}`, vendor: 'Kobo' });
};

const commentModelRule: ModelRule = (ua) => {
  const model = commentModel(ua);
  if (model === null) {
    return Object.freeze({ model: null, vendor: null });
  }
  return Object.freeze({ model, vendor: vendorOf(model) });
};

const modelRules: readonly ModelRule[] = [
  appleModel('iPod'),
  appleModel('iPhone'),
  appleModel('iPad'),
  fixedModel(/\b(Quest \d[\w]*)/, 'Meta'),
  fixedModel(/\b(Xbox (?:One|Series [XS]))/, 'Microsoft'),
  fixedModel(/\b(Nintendo Switch)\b/, 'Nintendo'),
  koboModel,
  commentModelRule,
];

export const detectModel = (ua: string): DeviceModel =>
  firstMatch(modelRules, ua) ?? Object.freeze({ model: null, vendor: null });

const DESKTOP_OS: readonly string[] = ['Windows', 'macOS', 'Mac OS X', 'ChromeOS', 'Linux'];

const isTvToken = (ua: string, model: string | null): boolean =>
  /SMART-TV|Web0S|Family Hub|AppleTV|Apple TV|Roku/.test(ua) ||
  (model !== null && /^A(?:FT|E)/.test(model));

// First match wins. Explicit device tokens beat the generic `Mobi` form-factor
// token (fridges, Android handhelds and e-readers also send `Mobile Safari`).
export const detectDeviceType = (ua: string, osName: string | null, model: string | null): DeviceType => {
  if (/iPod|iPhone/.test(ua)) {
    return 'phone';
  }
  if (/iPad/.test(ua)) {
    return 'tablet';
  }
  if (isTvToken(ua, model)) {
    return 'tv';
  }
  if (/PlayStation|Xbox|Nintendo/.test(ua) || (model !== null && /^Retroid/.test(model))) {
    return 'console';
  }
  if (/\bQuest \d/.test(ua)) {
    return 'vr';
  }
  if (/Kobo/.test(ua) || (model !== null && /^Palma/.test(model))) {
    return 'ereader';
  }
  if (/Tesla/.test(ua)) {
    return 'car';
  }
  if (/\bMobi/.test(ua)) {
    return 'phone';
  }
  if (isLibraryClient(ua)) {
    return 'server';
  }
  if (/Android [\d.]+/.test(ua)) {
    // Android platform without a Mobi token: Samsung Galaxy phone codes are
    // phones even without a browser token (Dalvik); the rest are tablets.
    return model !== null && /^SM-[SFA]/.test(model) ? 'phone' : 'tablet';
  }
  return osName !== null && DESKTOP_OS.includes(osName) ? 'desktop' : null;
};
