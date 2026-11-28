# open-ua

A full featured, dependency-free user-agent string parser for TypeScript and JavaScript. Parse the user agent string and get browser, operating system and device version of the user for free, forever. Pure string in, frozen result out — it never throws, on any input.

## Installation

```sh
npm install open-ua
```

## Usage

```js
import { parseUserAgent } from 'open-ua';

const result = parseUserAgent(
  'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
);

console.log(result);
```

Output (from the built library, frozen in depth):

```js
{
  ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1',
  browser: { name: 'Safari', version: '17.5' },
  engine: { name: 'WebKit', version: '605.1.15' },
  os: { name: 'iOS', version: '17.5' },
  device: { type: 'phone', model: 'iPhone', vendor: 'Apple' },
  bot: { isBot: false, name: null },
}
```

The package ships as CommonJS and works from both `require()` and ESM `import`:

```js
const { parseUserAgent } = require('open-ua');
```

## API

### `parseUserAgent(ua: string): ParsedUserAgent`

Parses a `User-Agent` string and returns a single, deeply frozen result object. Two guarantees hold for every input:

- **Never throws.** Malformed, empty, or even non-string input falls back to a null-component result instead of raising.
- **Frozen result.** The result object and its nested objects are `Object.freeze`d; treat them as immutable.

### `ParsedUserAgent`

```ts
interface ParsedUserAgent {
  readonly ua: string;          // echo of the input string
  readonly browser: Component;  // { name, version }
  readonly engine: Component;   // { name, version }
  readonly os: Component;        // { name, version }
  readonly device: DeviceInfo;  // { type, model, vendor }
  readonly bot: BotInfo;         // { isBot, name }
}
```

Every `name`, `version`, `model`, and `vendor` is either a non-empty string or `null` — there are no `undefined` fields. `Component` fields are `string | null`; `DeviceInfo` adds the `type` below.

### `DeviceType`

```ts
type DeviceType =
  | 'desktop'
  | 'phone'
  | 'tablet'
  | 'tv'
  | 'console'
  | 'vr'
  | 'ereader'
  | 'car'
  | 'server'
  | null;
```

`'server'` is reported for known non-browser HTTP clients (curl, Wget, okhttp, Python-urllib, PostmanRuntime). `null` means the string did not identify a device type.

Bots are reported through `bot` and are deliberately not reported as browsers, even when their strings carry Chrome tokens (e.g. Googlebot smartphone).

## Supported detection

- **Browsers:** Chrome (desktop and iOS), Firefox (desktop, iOS, and Focus), Safari (including iOS in-app WebView), Edge, Opera (Presto and Chromium-based), Samsung Internet, Amazon Silk, Android WebView, Facebook in-app browser, SeaMonkey, Internet Explorer, Nintendo Browser, Oculus Browser, QtWebEngine.
- **Engines:** Blink, WebKit, Gecko, Trident, EdgeHTML, Presto, NetFront, QtWebEngine.
- **Operating systems:** Windows (NT marketing versions XP through 10), Windows Phone, macOS, Mac OS X, iOS, Android, ChromeOS, Linux, Tizen, webOS, Roku OS, Firefox OS, PlayStation system software.
- **Device types:** desktop, phone, tablet, TV, console, VR headset, e-reader, in-car system, server.
- **Vendors:** Apple, Samsung, Google, Microsoft, Amazon, Motorola, Xiaomi, Honor, Huawei, Lenovo, Nintendo, Meta, Kobo, Retroid.
- **Bots:** any product token ending in `bot`, `crawler`, `spider`, or `fetcher` (Googlebot, bingbot, GPTBot, and friends), with the bot name reported.

## Development

```sh
npm install
npm test
```

`npm test` runs the Vitest suite; `npm run typecheck` runs `tsc --noEmit` and `npm run build` compiles `src/` to `dist/`.

## License

MIT — see the `license` field in [package.json](package.json).
