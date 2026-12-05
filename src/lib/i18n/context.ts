import { getContext, setContext } from 'svelte';
import type { ViracochaStrings } from '$lib/i18n/types.js';
import { es } from '$lib/i18n/es.js';

const KEY = Symbol('viracocha-strings');

export function setStrings(strings: Partial<ViracochaStrings>): void {
  const existing = getContext<ViracochaStrings | undefined>(KEY) ?? es;
  setContext(KEY, { ...existing, ...strings });
}

export function getStrings(): ViracochaStrings {
  return getContext<ViracochaStrings | undefined>(KEY) ?? es;
}
