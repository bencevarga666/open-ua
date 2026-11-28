export type DeviceType =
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

export interface Component {
  readonly name: string | null;
  readonly version: string | null;
}

export interface DeviceInfo {
  readonly type: DeviceType;
  readonly model: string | null;
  readonly vendor: string | null;
}

export interface DeviceModel {
  readonly model: string | null;
  readonly vendor: string | null;
}

export interface BotInfo {
  readonly isBot: boolean;
  readonly name: string | null;
}

export interface ParsedUserAgent {
  readonly ua: string;
  readonly browser: Component;
  readonly engine: Component;
  readonly os: Component;
  readonly device: DeviceInfo;
  readonly bot: BotInfo;
}
