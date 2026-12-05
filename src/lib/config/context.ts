import { getContext, setContext } from 'svelte';

export interface ViracochaConfig {
  homeHref?: string;
}

const KEY = Symbol('viracocha-config');

export function setConfig(config: ViracochaConfig): void {
  const existing = getContext<ViracochaConfig | undefined>(KEY) ?? {};
  setContext(KEY, { ...existing, ...config });
}

export function getConfig(): ViracochaConfig {
  return getContext<ViracochaConfig | undefined>(KEY) ?? {};
}
