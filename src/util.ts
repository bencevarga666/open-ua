import type { Component } from './types';

export type Rule<T> = (ua: string) => T | null;

export const firstMatch = <T>(rules: readonly Rule<T>[], ua: string): T | null => {
  for (const rule of rules) {
    const matched = rule(ua);
    if (matched !== null) {
      return matched;
    }
  }
  return null;
};

export const capture = (re: RegExp, ua: string): string | null => {
  const matched = re.exec(ua);
  return matched === null ? null : matched[1] ?? null;
};

export const frozenComponent = (name: string | null, version: string | null): Component =>
  Object.freeze({ name, version });

export const nullComponent = (): Component => frozenComponent(null, null);

export const appleVersion = (raw: string): string => raw.replace(/_/g, '.');
