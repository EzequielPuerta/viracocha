import type { ViracochaStrings } from '$lib/i18n/types.js';
import { en } from '$lib/i18n/en.js';
import { es } from '$lib/i18n/es.js';

/** The language everything falls back to. */
export const DEFAULT_LOCALE = 'es';

const registry = new Map<string, Partial<ViracochaStrings>>([
	['es', es],
	['en', en]
]);
const resolved = new Map<string, ViracochaStrings>();

/**
 * Adds a language, or replaces one: `registerLocale('pt', { save: 'Salvar', … })`. What it leaves out falls back to its base
 * language (`pt` for `pt-BR`) and then to Spanish. Then `setLocale('pt')` uses it.
 */
export function registerLocale(code: string, strings: Partial<ViracochaStrings>): void {
	registry.set(code, strings);
	resolved.clear();
}

/** The languages that can be passed to `setLocale`. */
export function availableLocales(): string[] {
	return [...registry.keys()];
}

/** The strings of a language, complete: its own, over its base language, over Spanish. Unknown languages give Spanish. */
export function stringsFor(code: string): ViracochaStrings {
	let strings = resolved.get(code);
	if (!strings) {
		const base = code.split('-')[0];
		strings = { ...es, ...registry.get(base), ...registry.get(code) } as ViracochaStrings;
		resolved.set(code, strings);
	}
	return strings;
}
