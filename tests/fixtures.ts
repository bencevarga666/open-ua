import type { DeviceType } from '../src/index';

// --- Fixture types ---------------------------------------------------------

export interface ExpectedComponent {
  readonly name: string | null;
  readonly version: string | null;
}

export interface Expected {
  readonly browser?: Readonly<ExpectedComponent>;
  readonly engine?: Readonly<ExpectedComponent>;
  readonly os?: Readonly<ExpectedComponent>;
  readonly deviceType?: DeviceType;
  readonly model?: string | null;
  readonly vendor?: string | null;
  readonly isBot?: boolean;
  readonly botName?: string | null;
}

export interface Fixture {
  readonly id: number;
  readonly sub?: string;
  readonly ua: string;
  readonly expected: Expected;
}

const component = (name: string | null, version: string | null): ExpectedComponent => ({
  name,
  version,
});

const webviewChrome = '155.0.8059.43';

// Chrome version defaults to the 155.0.8059.43 WebView build seen on most
// 2026 Samsung/Xiaomi/Honor/Pixel WebView strings; SM-F766B shipped 153.0.8010.36.
const webviewUa = (model: string, android: string, build: string, chrome: string = webviewChrome): string =>
  `Mozilla/5.0 (Linux; Android ${android}; ${model}${build !== '' ? ` Build/${build}` : ''}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chrome} Mobile Safari/537.36`;

const tabletWebviewUa = (model: string, android: string, build: string, chrome: string): string =>
  `Mozilla/5.0 (Linux; Android ${android}; ${model}${build !== '' ? ` Build/${build}` : ''}; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/${chrome} Safari/537.36`;

// --- Section A: desktop browsers (fixtures 1-7, 11, 15, 18) ---------------

const desktopFixtures: readonly Fixture[] = [
  {
    id: 1,
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36',
    expected: {
      browser: component('Chrome', '156.0.0.0'),
      engine: component('Blink', '156.0.0.0'),
      os: component('Windows', '10'),
      deviceType: 'desktop',
    },
  },
  {
    id: 2,
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36',
    expected: {
      browser: component('Chrome', '156.0.0.0'),
      engine: component('Blink', '156.0.0.0'),
      os: component('macOS', '10.15.7'),
      deviceType: 'desktop',
    },
  },
  {
    id: 3,
    ua: 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36',
    expected: {
      browser: component('Chrome', '155.0.0.0'),
      engine: component('Blink', '155.0.0.0'),
      os: component('Linux', null),
      deviceType: 'desktop',
    },
  },
  {
    id: 4,
    ua: 'Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/154.0.0.0 Safari/537.36',
    expected: {
      browser: component('Chrome', '154.0.0.0'),
      engine: component('Blink', '154.0.0.0'),
      os: component('ChromeOS', '14541.0.0'),
      deviceType: 'desktop',
    },
  },
  {
    id: 5,
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Safari/537.36 Edg/156.0.0.0',
    expected: {
      browser: component('Edge', '156.0.0.0'),
      engine: component('Blink', '156.0.0.0'),
      os: component('Windows', '10'),
      deviceType: 'desktop',
    },
  },
  {
    id: 6,
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36 Edg/155.0.0.0',
    expected: {
      browser: component('Edge', '155.0.0.0'),
      engine: component('Blink', '155.0.0.0'),
      os: component('macOS', '10.15.7'),
      deviceType: 'desktop',
    },
  },
  {
    id: 7,
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0.0.0 Safari/537.36 OPR/136.0.0.0',
    expected: {
      browser: component('Opera', '136.0.0.0'),
      engine: component('Blink', '152.0.0.0'),
      os: component('Windows', '10'),
      deviceType: 'desktop',
    },
  },
  {
    id: 11,
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0.1 Safari/605.1.15',
    expected: {
      browser: component('Safari', '27.0.1'),
      engine: component('WebKit', '605.1.15'),
      os: component('macOS', '10.15.7'),
      deviceType: 'desktop',
    },
  },
  {
    id: 15,
    ua: 'Mozilla/5.0 (Windows NT 10.0; WOW64; Trident/7.0; rv:11.0) like Gecko',
    expected: {
      browser: component('Internet Explorer', '11.0'),
      engine: component('Trident', '7.0'),
      os: component('Windows', '10'),
      deviceType: 'desktop',
    },
  },
  {
    id: 18,
    sub: 'Windows NT 5.1',
    ua: 'Mozilla/5.0 (Windows NT 5.1; rv:10.0) Gecko/20100101 Firefox/10.0',
    expected: { os: component('Windows', 'XP') },
  },
  {
    id: 18,
    sub: 'Windows NT 6.0',
    ua: 'Mozilla/5.0 (Windows NT 6.0; rv:10.0) Gecko/20100101 Firefox/10.0',
    expected: { os: component('Windows', 'Vista') },
  },
  {
    id: 18,
    sub: 'Windows NT 6.2',
    ua: 'Mozilla/5.0 (Windows NT 6.2; rv:10.0) Gecko/20100101 Firefox/10.0',
    expected: { os: component('Windows', '8') },
  },
  {
    id: 18,
    sub: 'Windows NT 6.3',
    ua: 'Mozilla/5.0 (Windows NT 6.3; rv:10.0) Gecko/20100101 Firefox/10.0',
    expected: { os: component('Windows', '8.1') },
  },
  {
    id: 18,
    sub: 'Windows NT 10.0 (Windows 11 indistinguishable)',
    ua: 'Mozilla/5.0 (Windows NT 10.0; rv:10.0) Gecko/20100101 Firefox/10.0',
    expected: { os: component('Windows', '10') },
  },
  {
    id: 89,
    sub: 'Opera desktop, trailing edition comment',
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/139.0.0.0 Safari/537.36 OPR/124.0.0.0 (Edition developer)',
    expected: {
      browser: component('Opera', '124.0.0.0'),
      engine: component('Blink', '139.0.0.0'),
      os: component('Windows', '10'),
      deviceType: 'desktop',
    },
  },
  {
    id: 92,
    sub: 'Presto Opera, Version token wins',
    ua: 'Opera/9.80 (Macintosh; Intel Mac OS X; U; en) Presto/2.2.15 Version/10.00',
    expected: {
      browser: component('Opera', '10.00'),
      engine: component('Presto', '2.2.15'),
      os: component('macOS', null),
      deviceType: 'desktop',
    },
  },
  {
    id: 93,
    sub: 'Presto Opera, no Version token',
    ua: 'Opera/9.60 (Windows NT 6.0; U; en) Presto/2.1.1',
    expected: {
      browser: component('Opera', '9.60'),
      engine: component('Presto', '2.1.1'),
      os: component('Windows', 'Vista'),
      deviceType: 'desktop',
    },
  },
];

// --- MDN Gecko forms (fixtures 8-10, 12-14, 16-17) + section C (30-34) ----

const firefoxGeckoFixtures: readonly Fixture[] = [
  {
    id: 8,
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:159.0) Gecko/20100101 Firefox/159.0',
    expected: {
      browser: component('Firefox', '159.0'),
      engine: component('Gecko', '159.0'),
      os: component('Windows', '10'),
      deviceType: 'desktop',
    },
  },
  {
    id: 9,
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:157.0) Gecko/20100101 Firefox/157.0',
    expected: {
      browser: component('Firefox', '157.0'),
      engine: component('Gecko', '157.0'),
      os: component('macOS', '10.15'),
      deviceType: 'desktop',
    },
  },
  {
    id: 10,
    ua: 'Mozilla/5.0 (X11; Linux x86_64; rv:157.0) Gecko/20100101 Firefox/157.0',
    expected: {
      browser: component('Firefox', '157.0'),
      engine: component('Gecko', '157.0'),
      os: component('Linux', null),
      deviceType: 'desktop',
    },
  },
  {
    id: 12,
    ua: 'Mozilla/5.0 (Windows NT 6.1; Win64; x64; rv:47.0) Gecko/20100101 Firefox/47.0',
    expected: {
      browser: component('Firefox', '47.0'),
      engine: component('Gecko', '47.0'),
      os: component('Windows', '7'),
      deviceType: 'desktop',
    },
  },
  {
    id: 13,
    ua: 'Mozilla/5.0 (Macintosh; PPC Mac OS X 10.5; rv:10.0) Gecko/20100101 Firefox/10.0',
    expected: {
      browser: component('Firefox', '10.0'),
      engine: component('Gecko', '10.0'),
      os: component('Mac OS X', '10.5'),
      deviceType: 'desktop',
    },
  },
  {
    id: 14,
    ua: 'Mozilla/5.0 (X11; Linux i686; rv:10.0) Gecko/20100101 Firefox/10.0',
    expected: {
      browser: component('Firefox', '10.0'),
      engine: component('Gecko', '10.0'),
      os: component('Linux', null),
      deviceType: 'desktop',
    },
  },
  {
    id: 16,
    ua: 'Mozilla/5.0 (Windows NT 10.0; WOW64; rv:47.0) Gecko/20100101 Firefox/47.0',
    expected: {
      browser: component('Firefox', '47.0'),
      engine: component('Gecko', '47.0'),
      os: component('Windows', '10'),
      deviceType: 'desktop',
    },
  },
  {
    id: 17,
    ua: 'Mozilla/5.0 (Windows NT 6.1; rv:10.0) Gecko/20100101 Firefox/10.0 SeaMonkey/2.7.1',
    expected: {
      browser: component('SeaMonkey', '2.7.1'),
      engine: component('Gecko', '10.0'),
      os: component('Windows', '7'),
      deviceType: 'desktop',
    },
  },
  {
    id: 30,
    ua: 'Mozilla/5.0 (Android 4.4; Mobile; rv:41.0) Gecko/41.0 Firefox/41.0',
    expected: {
      browser: component('Firefox', '41.0'),
      engine: component('Gecko', '41.0'),
      os: component('Android', '4.4'),
      deviceType: 'phone',
      model: null,
    },
  },
  {
    id: 31,
    ua: 'Mozilla/5.0 (Android 4.4; Tablet; rv:41.0) Gecko/41.0 Firefox/41.0',
    expected: {
      browser: component('Firefox', '41.0'),
      engine: component('Gecko', '41.0'),
      os: component('Android', '4.4'),
      deviceType: 'tablet',
    },
  },
  {
    id: 32,
    ua: 'Mozilla/5.0 (Mobile; rv:15.0) Gecko/15.0 Firefox/15.0',
    expected: {
      browser: component('Firefox', '15.0'),
      engine: component('Gecko', '15.0'),
      os: component('Firefox OS', null),
      deviceType: 'phone',
    },
  },
  {
    id: 33,
    ua: 'Mozilla/5.0 (Linux; Android 7.0) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Focus/1.0 Chrome/59.0.3029.83 Mobile Safari/537.36',
    expected: {
      browser: component('Firefox Focus', '1.0'),
      engine: component('Blink', '59.0.3029.83'),
      os: component('Android', '7.0'),
      deviceType: 'phone',
    },
  },
  {
    id: 34,
    ua: 'Mozilla/5.0 (Linux; Android 7.0) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Focus/1.0 Chrome/59.0.3029.83 Safari/537.36',
    expected: {
      browser: component('Firefox Focus', '1.0'),
      engine: component('Blink', '59.0.3029.83'),
      os: component('Android', '7.0'),
      deviceType: 'tablet',
    },
  },
  {
    id: 85,
    sub: 'Focus 6.0 GeckoView',
    ua: 'Mozilla/5.0 (Android 7.0; Mobile; rv:62.0) Gecko/62.0 Firefox/62.0',
    expected: {
      browser: component('Firefox', '62.0'),
      engine: component('Gecko', '62.0'),
      os: component('Android', '7.0'),
      deviceType: 'phone',
      model: null,
    },
  },
];

// --- Section B: mobile Chrome/Android (19-29) + section E: tablets (45-49) --

const androidFixtures: readonly Fixture[] = [
  {
    id: 19,
    ua: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/156.0.0.0 Mobile Safari/537.36',
    expected: {
      browser: component('Chrome', '156.0.0.0'),
      engine: component('Blink', '156.0.0.0'),
      os: component('Android', '10'),
      deviceType: 'phone',
      model: null,
    },
  },
  {
    id: 20,
    ua: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Mobile Safari/537.36',
    expected: {
      browser: component('Chrome', '155.0.0.0'),
      engine: component('Blink', '155.0.0.0'),
      os: component('Android', '10'),
      deviceType: 'phone',
      model: null,
    },
  },
  {
    id: 21,
    ua: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/155.0.0.0 Safari/537.36',
    expected: {
      browser: component('Chrome', '155.0.0.0'),
      engine: component('Blink', '155.0.0.0'),
      os: component('Android', '10'),
      deviceType: 'tablet',
      model: null,
    },
  },
  {
    id: 22,
    ua: 'Mozilla/5.0 (Linux; Android 17; SM-S948B Build/CP2A.260605.016; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/155.0.8059.43 Mobile Safari/537.36',
    expected: {
      browser: component('Android WebView', '155.0.8059.43'),
      engine: component('Blink', '155.0.8059.43'),
      os: component('Android', '17'),
      deviceType: 'phone',
      model: 'SM-S948B',
      vendor: 'Samsung',
    },
  },
  {
    id: 23,
    sub: 'SM-S938B',
    ua: webviewUa('SM-S938B', '16', 'BP4A.251205.006'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'SM-S938B',
      vendor: 'Samsung',
    },
  },
  {
    id: 23,
    sub: 'SM-S931B',
    ua: webviewUa('SM-S931B', '16', 'BP4A.251205.006'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'SM-S931B',
      vendor: 'Samsung',
    },
  },
  {
    id: 23,
    sub: 'SM-S921B',
    ua: webviewUa('SM-S921B', '16', 'BP4A.251205.006'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'SM-S921B',
      vendor: 'Samsung',
    },
  },
  {
    id: 23,
    sub: 'SM-F966B',
    ua: webviewUa('SM-F966B', '16', 'BP4A.251205.006'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'SM-F966B',
      vendor: 'Samsung',
    },
  },
  {
    id: 23,
    sub: 'SM-F766B',
    ua: webviewUa('SM-F766B', '16', 'BP4A.251205.006', '153.0.8010.36'),
    expected: {
      browser: component('Android WebView', '153.0.8010.36'),
      engine: component('Blink', '153.0.8010.36'),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'SM-F766B',
      vendor: 'Samsung',
    },
  },
  {
    id: 23,
    sub: 'SM-A165F',
    ua: webviewUa('SM-A165F', '16', 'BP4A.251205.006'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'SM-A165F',
      vendor: 'Samsung',
    },
  },
  {
    id: 24,
    ua: webviewUa('Pixel 10 Pro', '17', 'CP3A.261005.005'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '17'),
      deviceType: 'phone',
      model: 'Pixel 10 Pro',
      vendor: 'Google',
    },
  },
  {
    id: 25,
    ua: webviewUa('Pixel 9', '17', 'CP3A.261005.005'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '17'),
      deviceType: 'phone',
      model: 'Pixel 9',
      vendor: 'Google',
    },
  },
  {
    id: 26,
    ua: webviewUa('moto g - 2025', '16', 'W1VKS36H.9-12-9-8-4'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'moto g - 2025',
      vendor: 'Motorola',
    },
  },
  {
    id: 27,
    ua: webviewUa('24117RN76E', '16', 'BP2A.250605.031.A3'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: '24117RN76E',
      vendor: 'Xiaomi',
    },
  },
  {
    id: 28,
    ua: webviewUa('2406APNFAG', '16', 'BP2A.250605.031.A3'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: '2406APNFAG',
    },
  },
  {
    id: 29,
    ua: webviewUa('ABR-NX1', '16', 'HONORABR-N31'),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'ABR-NX1',
      vendor: 'Honor',
    },
  },
  {
    id: 88,
    sub: 'pre-reduction Chrome names the model',
    ua: 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.12.45 Mobile Safari/537.36',
    expected: {
      browser: component('Chrome', '143.0.12.45'),
      engine: component('Blink', '143.0.12.45'),
      os: component('Android', '16'),
      deviceType: 'phone',
      model: 'Pixel 9',
      vendor: 'Google',
    },
  },
  {
    id: 90,
    sub: 'Opera on Android (OPR token)',
    ua: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36 OPR/92.0.0.0',
    expected: {
      browser: component('Opera', '92.0.0.0'),
      engine: component('Blink', '140.0.0.0'),
      os: component('Android', '10'),
      deviceType: 'phone',
      model: null,
    },
  },
  {
    id: 91,
    sub: 'Edge on Android (EdgA token)',
    ua: 'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/141.0.0.0 Mobile Safari/537.36 EdgA/141.0.0.0',
    expected: {
      browser: component('Edge', '141.0.0.0'),
      engine: component('Blink', '141.0.0.0'),
      os: component('Android', '10'),
      deviceType: 'phone',
      model: null,
    },
  },
  {
    id: 45,
    ua: tabletWebviewUa('SM-X210', '16', 'BP2A.250605.031.A3', webviewChrome),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'tablet',
      model: 'SM-X210',
      vendor: 'Samsung',
    },
  },
  {
    id: 46,
    ua: tabletWebviewUa('Lenovo TB-X606F', '10', 'QP1A.190711.020', webviewChrome),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '10'),
      deviceType: 'tablet',
      model: 'Lenovo TB-X606F',
      vendor: 'Lenovo',
    },
  },
  {
    id: 47,
    ua: tabletWebviewUa('AGS6-W09', '10', 'HUAWEIAGS6-W09', '114.0.5735.196'),
    expected: {
      browser: component('Android WebView', '114.0.5735.196'),
      engine: component('Blink', '114.0.5735.196'),
      os: component('Android', '10'),
      deviceType: 'tablet',
      model: 'AGS6-W09',
      vendor: 'Huawei',
    },
  },
  {
    id: 48,
    ua: tabletWebviewUa('NDL-W09', '16', 'HONORNDL-W09', webviewChrome),
    expected: {
      browser: component('Android WebView', webviewChrome),
      engine: component('Blink', webviewChrome),
      os: component('Android', '16'),
      deviceType: 'tablet',
      model: 'NDL-W09',
      vendor: 'Honor',
    },
  },
  {
    id: 49,
    ua: 'Mozilla/5.0 (Linux; Android 11; KFTUWI) AppleWebKit/537.36 (KHTML, like Gecko) Silk/152.5.31 like Chrome/152.0.7977.158 Safari/537.36',
    expected: {
      browser: component('Amazon Silk', '152.5.31'),
      engine: component('Blink', '152.0.7977.158'),
      os: component('Android', '11'),
      deviceType: 'tablet',
      model: 'KFTUWI',
      vendor: 'Amazon',
    },
  },
];

// --- Section D: iOS (35-44) + fixture 84 (in-app browser) -------------------

const iosFixtures: readonly Fixture[] = [
  {
    id: 35,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.0.1 Mobile/15E148 Safari/604.1',
    expected: {
      browser: component('Safari', '27.0.1'),
      engine: component('WebKit', '605.1.15'),
      os: component('iOS', '18.7'),
      deviceType: 'phone',
      model: 'iPhone',
      vendor: 'Apple',
    },
  },
  {
    id: 36,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.7.5 Mobile/15E148 Safari/604.1',
    expected: {
      browser: component('Safari', '18.7.5'),
      os: component('iOS', '18.7'),
      deviceType: 'phone',
    },
  },
  {
    id: 37,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148',
    expected: {
      browser: component('Safari', null),
      engine: component('WebKit', '605.1.15'),
      os: component('iOS', '18.7'),
      deviceType: 'phone',
    },
  },
  {
    id: 38,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 27_0_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/156.0.8078.54 Mobile/15E148 Safari/604.1',
    expected: {
      browser: component('Chrome', '156.0.8078.54'),
      os: component('iOS', '27.0.1'),
      deviceType: 'phone',
    },
  },
  {
    id: 39,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_6_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/155.0.8059.37 Mobile/15E148 Safari/604.1',
    expected: {
      browser: component('Chrome', '155.0.8059.37'),
      os: component('iOS', '26.6.2'),
      deviceType: 'phone',
    },
  },
  {
    id: 40,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/157.0 Mobile/15E148 Safari/604.1',
    expected: {
      browser: component('Firefox', '157.0'),
      os: component('iOS', '18.7'),
      deviceType: 'phone',
    },
  },
  {
    id: 41,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_6_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) EdgiOS/153.0.4234.46 Version/26.0 Mobile/15E148 Safari/604.1',
    expected: {
      browser: component('Edge', '153.0.4234.46'),
      os: component('iOS', '26.6.2'),
      deviceType: 'phone',
    },
  },
  {
    id: 42,
    ua: 'Mozilla/5.0 (iPod touch; CPU iPhone OS 8_3 like Mac OS X) AppleWebKit/600.1.4 (KHTML, like Gecko) FxiOS/1.0 Mobile/12F69 Safari/600.1.4',
    expected: {
      browser: component('Firefox', '1.0'),
      engine: component('WebKit', '600.1.4'),
      os: component('iOS', '8.3'),
      deviceType: 'phone',
      model: 'iPod',
      vendor: 'Apple',
    },
  },
  {
    id: 43,
    ua: 'Mozilla/5.0 (iPad; CPU OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.6.1 Mobile/15E148 Safari/604.1',
    expected: {
      browser: component('Safari', '26.6.1'),
      engine: component('WebKit', '605.1.15'),
      os: component('iOS', '18.7'),
      deviceType: 'tablet',
      model: 'iPad',
    },
  },
  {
    id: 44,
    ua: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_4) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/13.1 Safari/605.1.15',
    expected: {
      browser: component('Safari', '13.1'),
      os: component('macOS', '10.15.4'),
      deviceType: 'desktop',
    },
  },
  {
    id: 86,
    sub: 'FxiOS on iPhone',
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 8_3 like Mac OS X) AppleWebKit/600.1.4 (KHTML, like Gecko) FxiOS/1.0 Mobile/12F69 Safari/600.1.4',
    expected: {
      browser: component('Firefox', '1.0'),
      engine: component('WebKit', '600.1.4'),
      os: component('iOS', '8.3'),
      deviceType: 'phone',
      model: 'iPhone',
      vendor: 'Apple',
    },
  },
  {
    id: 87,
    sub: 'Focus for iOS',
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 12_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) FxiOS/7.0.4 Mobile/16B91 Safari/605.1.15',
    expected: {
      browser: component('Firefox', '7.0.4'),
      engine: component('WebKit', '605.1.15'),
      os: component('iOS', '12.1'),
      deviceType: 'phone',
      model: 'iPhone',
      vendor: 'Apple',
    },
  },
  {
    id: 84,
    ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 [FBAN/FBIOS;FBAV/470.0.0.0]',
    expected: {
      browser: component('Facebook', '470.0.0.0'),
      os: component('iOS', '18.5'),
      deviceType: 'phone',
    },
  },
];

// --- Section F: smart TV / set-top boxes (50-54) + fixture 83 (Roku) -------

const tvFixtures: readonly Fixture[] = [
  {
    id: 50,
    ua: 'Mozilla/5.0 (SMART-TV; Linux; Tizen 5.5) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/3.0 Chrome/94.0.4606.31 TV Safari/537.36',
    expected: {
      browser: component('Samsung Internet', '3.0'),
      engine: component('Blink', '94.0.4606.31'),
      os: component('Tizen', '5.5'),
      deviceType: 'tv',
    },
  },
  {
    id: 51,
    ua: 'Mozilla/5.0 (Web0S; Linux/SmartTV) AppleWebKit/537.36 (KHTML, like Gecko) QtWebEngine/5.2.1 Chrome/38.0.2125.122 Safari/537.36 WebAppManager',
    expected: {
      browser: component('QtWebEngine', '5.2.1'),
      engine: component('QtWebEngine', '5.2.1'),
      os: component('webOS', null),
      deviceType: 'tv',
    },
  },
  {
    id: 52,
    ua: 'Mozilla/5.0 (Linux; Android 9; AFTSS) AppleWebKit/537.36 (KHTML, like Gecko) Silk/138.19.9 like Chrome/138.0.7204.244 Safari/537.36',
    expected: {
      browser: component('Amazon Silk', '138.19.9'),
      engine: component('Blink', '138.0.7204.244'),
      os: component('Android', '9'),
      deviceType: 'tv',
      model: 'AFTSS',
      vendor: 'Amazon',
    },
  },
  {
    id: 53,
    ua: 'Mozilla/5.0 (Linux; Android 9; AEOAT) AppleWebKit/537.36 (KHTML, like Gecko) Silk/138.19.9 like Chrome/138.0.7204.244 Safari/537.36',
    expected: {
      browser: component('Amazon Silk', '138.19.9'),
      engine: component('Blink', '138.0.7204.244'),
      os: component('Android', '9'),
      deviceType: 'tv',
      model: 'AEOAT',
      vendor: 'Amazon',
    },
  },
  {
    id: 54,
    ua: 'Mozilla/5.0 (Linux; Tizen 7.0; SAMSUNG Family Hub 10.0), AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/1.0 Chrome/108.9.5359.1 Mobile Safari/537.36',
    expected: {
      browser: component('Samsung Internet', '1.0'),
      engine: component('Blink', '108.9.5359.1'),
      os: component('Tizen', '7.0'),
      deviceType: 'tv',
      model: 'SAMSUNG Family Hub 10.0',
      vendor: 'Samsung',
    },
  },
  {
    id: 83,
    ua: 'Mozilla/5.0 (Roku; RokuTV/9.0) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/108.0.0.0 Safari/537.36',
    expected: {
      os: component('Roku OS', null),
      deviceType: 'tv',
    },
  },
  {
    id: 95,
    sub: 'Roku DVP, non-Mozilla',
    ua: 'Roku/DVP-16.0',
    expected: {
      browser: component(null, null),
      engine: component(null, null),
      os: component('Roku OS', null),
      deviceType: 'tv',
    },
  },
  {
    id: 96,
    sub: 'Apple TV media framework',
    ua: 'AppleCoreMedia/1.0.0.24J361 (Apple TV; U; CPU OS 27_0 like Mac OS X; en_us)',
    expected: {
      browser: component(null, null),
      engine: component(null, null),
      os: component('iOS', '27.0'),
      deviceType: 'tv',
      model: null,
      vendor: null,
    },
  },
];

// --- Section G: consoles / handhelds / VR / e-readers (55-62) + fixture 82 --

const deviceFixtures: readonly Fixture[] = [
  {
    id: 55,
    ua: 'Mozilla/5.0 (PlayStation; PlayStation 5/14.10) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
    expected: {
      browser: component('Safari', '17.0'),
      engine: component('WebKit', '605.1.15'),
      os: component('PlayStation 5', '14.10'),
      deviceType: 'console',
    },
  },
  {
    id: 56,
    ua: 'Mozilla/5.0 (PlayStation; PlayStation 4/14.00) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
    expected: {
      browser: component('Safari', '17.0'),
      os: component('PlayStation 4', '14.00'),
      deviceType: 'console',
    },
  },
  {
    id: 57,
    ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64; Xbox; Xbox One) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36 Edge/44.18363.8131',
    expected: {
      browser: component('Edge', '44.18363.8131'),
      engine: component('EdgeHTML', '44.18363.8131'),
      os: component('Windows', '10'),
      deviceType: 'console',
      model: 'Xbox One',
      vendor: 'Microsoft',
    },
  },
  {
    id: 58,
    ua: 'Mozilla/5.0 (Nintendo Switch; WifiWebAuthApplet) AppleWebKit/613.0 (KHTML, like Gecko) NF/6.0.3.31.11 NintendoBrowser/5.1.0.55481',
    expected: {
      browser: component('Nintendo Browser', '5.1.0.55481'),
      engine: component('NetFront', '6.0.3.31.11'),
      os: component(null, null),
      deviceType: 'console',
      model: 'Nintendo Switch',
      vendor: 'Nintendo',
    },
  },
  {
    id: 59,
    ua: 'Mozilla/5.0 (Linux; Android 13; Retroid Pocket 5 Build/TKQ1.240621.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/109.0.5414.123 Mobile Safari/537.36',
    expected: {
      browser: component('Android WebView', '109.0.5414.123'),
      engine: component('Blink', '109.0.5414.123'),
      os: component('Android', '13'),
      deviceType: 'console',
      model: 'Retroid Pocket 5',
      vendor: 'Retroid',
    },
  },
  {
    id: 60,
    ua: 'Mozilla/5.0 (X11; Linux x86_64; Quest 3) AppleWebKit/537.36 (KHTML, like Gecko) OculusBrowser/152.1.0.34.52.1079628208 Chrome/152.0.7977.83 VR Safari/537.36',
    expected: {
      browser: component('Oculus Browser', '152.1.0.34.52.1079628208'),
      engine: component('Blink', '152.0.7977.83'),
      os: component('Linux', null),
      deviceType: 'vr',
      model: 'Quest 3',
      vendor: 'Meta',
    },
  },
  {
    id: 61,
    ua: 'Mozilla/5.0 (Linux; Android 13; Palma2 Build/2026-08-06_19-08_4.2-rel_0806_38386247c; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/153.0.8010.36 Mobile Safari/537.36',
    expected: {
      browser: component('Android WebView', '153.0.8010.36'),
      engine: component('Blink', '153.0.8010.36'),
      os: component('Android', '13'),
      deviceType: 'ereader',
      model: 'Palma2',
    },
  },
  {
    id: 62,
    ua: 'Mozilla/5.0 (Linux; U; Android 2.0; en-us;) AppleWebKit/538.1 (KHTML, like Gecko) Version/4.0 Mobile Safari/538.1 (Kobo Touch 0376/4.38.23828)',
    expected: {
      browser: component('Safari', null),
      engine: component('WebKit', '538.1'),
      os: component('Android', '2.0'),
      deviceType: 'ereader',
      model: 'Kobo Touch',
      vendor: 'Kobo',
    },
  },
  {
    id: 82,
    ua: 'Mozilla/5.0 (X11; Linux) AppleWebKit/537.36 (KHTML, like Gecko) Safari/537.36 Tesla/2026.1',
    expected: {
      deviceType: 'car',
    },
  },
];

// --- Section H: bots and crawlers (63-67) ----------------------------------

const botFixtures: readonly Fixture[] = [
  {
    id: 63,
    ua: 'Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    expected: {
      browser: component(null, null),
      engine: component(null, null),
      os: component(null, null),
      deviceType: null,
      isBot: true,
      botName: 'Googlebot',
    },
  },
  {
    id: 64,
    ua: 'Mozilla/5.0 (Linux; Android 6.0.1; Nexus 5X Build/MMB29P) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/153.0.8010.52 Mobile Safari/537.36 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)',
    expected: {
      browser: component(null, null),
      engine: component('Blink', '153.0.8010.52'),
      os: component('Android', '6.0.1'),
      deviceType: 'phone',
      model: 'Nexus 5X',
      vendor: 'Google',
      isBot: true,
      botName: 'Googlebot',
    },
  },
  {
    id: 65,
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; bingbot/2.0; +http://www.bing.com/bingbot.htm) Chrome/136.0.0.0 Safari/537.36',
    expected: {
      browser: component(null, null),
      engine: component('Blink', '136.0.0.0'),
      isBot: true,
      botName: 'bingbot',
    },
  },
  {
    id: 66,
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; GPTBot/1.4; +https://openai.com/gptbot)',
    expected: {
      browser: component(null, null),
      engine: component('WebKit', '537.36'),
      isBot: true,
      botName: 'GPTBot',
    },
  },
  {
    id: 67,
    ua: 'Mozilla/5.0 AppleWebKit/537.36 (KHTML, like Gecko; compatible; ClaudeBot/1.0; +claudebot@anthropic.com)',
    expected: {
      browser: component(null, null),
      engine: component('WebKit', '537.36'),
      isBot: true,
      botName: 'ClaudeBot',
    },
  },
  {
    id: 94,
    sub: 'generic bot-token rule',
    ua: 'Mozilla/5.0 (compatible; YandexAccessibilityBot/3.0; +http://yandex.com/bots)',
    expected: {
      browser: component(null, null),
      engine: component(null, null),
      os: component(null, null),
      deviceType: null,
      isBot: true,
      botName: 'YandexAccessibilityBot',
    },
  },
];

// --- Section I: non-browser clients (68-72) --------------------------------

const libraryFixtures: readonly Fixture[] = [
  {
    id: 68,
    ua: 'curl/8.5.0',
    expected: {
      browser: component(null, null),
      engine: component(null, null),
      os: component(null, null),
      deviceType: 'server',
      isBot: false,
    },
  },
  {
    id: 69,
    ua: 'Wget/1.21.4 (linux-gnu)',
    expected: {
      browser: component(null, null),
      os: component('Linux', null),
      deviceType: 'server',
    },
  },
  {
    id: 70,
    ua: 'okhttp/4.12.0',
    expected: {
      browser: component(null, null),
      deviceType: 'server',
    },
  },
  {
    id: 71,
    ua: 'Python-urllib/3.11',
    expected: {
      browser: component(null, null),
      deviceType: 'server',
    },
  },
  {
    id: 72,
    ua: 'Dalvik/2.1.0 (Linux; U; Android 13; SM-S918B)',
    expected: {
      browser: component(null, null),
      os: component('Android', '13'),
      deviceType: 'phone',
      model: 'SM-S918B',
      vendor: 'Samsung',
    },
  },
];

// --- Section J: edge cases / robustness (73-77, 81) ------------------------

const allNull: Readonly<Expected> = {
  browser: component(null, null),
  engine: component(null, null),
  os: component(null, null),
  deviceType: null,
  model: null,
  vendor: null,
  isBot: false,
  botName: null,
};

const robustnessFixtures: readonly Fixture[] = [
  { id: 73, ua: '', expected: allNull },
  { id: 74, ua: 'Mozilla/5.0', expected: allNull },
  { id: 75, ua: 'not a user agent at all', expected: allNull },
  { id: 76, ua: '   ', expected: allNull },
  { id: 77, ua: 'a'.repeat(10000), expected: allNull },
  {
    id: 81,
    ua: 'Opera/9.80 (Android; Opera Mini/7.0) Presto/2.12 Mobile/1234',
    expected: {
      deviceType: 'phone',
      engine: component('Presto', '2.12'),
    },
  },
];

// --- Exports ---------------------------------------------------------------

export {
  desktopFixtures,
  firefoxGeckoFixtures,
  androidFixtures,
  iosFixtures,
  tvFixtures,
  deviceFixtures,
  botFixtures,
  libraryFixtures,
  robustnessFixtures,
};

export const allFixtures: readonly Fixture[] = [
  ...desktopFixtures,
  ...firefoxGeckoFixtures,
  ...androidFixtures,
  ...iosFixtures,
  ...tvFixtures,
  ...deviceFixtures,
  ...botFixtures,
  ...libraryFixtures,
  ...robustnessFixtures,
];
