import type { BotInfo } from './types';
import { capture } from './util';

// Bot tokens: a product or comment token whose name ends in bot/crawler/spider/
// fetcher (case-insensitive tail), e.g. Googlebot/2.1, GPTBot/1.4.
const BOT_TOKEN = /\b([A-Za-z][A-Za-z0-9_-]*(?:[Bb]ot|[Cc]rawler|[Ss]pider|[Ff]etcher))(?:\/[\d.]+)?/;

export const detectBot = (ua: string): BotInfo => {
  const name = capture(BOT_TOKEN, ua);
  return Object.freeze({ isBot: name !== null, name });
};
