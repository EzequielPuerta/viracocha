import { getContext, setContext } from 'svelte';
import type { ViracochaStrings } from '$lib/i18n/types.js';
import { es } from '$lib/i18n/es.js';
import { DEFAULT_LOCALE, stringsFor } from '$lib/i18n/locales.js';

const KEY = Symbol('viracocha-strings');

interface I18nContext {
	/** The complete strings now. Read each time, so a change of language is followed. */
	strings: () => ViracochaStrings;
	locale: () => string;
}

const read = () => getContext<I18nContext | undefined>(KEY);

/**
 * Sets the language of this component tree, in the root layout. Pass a function to follow a language that changes
 * (`setLocale(() => data.locale)`). Languages: `es` and `en` come with viracocha, `registerLocale` adds more; an unknown one is Spanish.
 *
 * `overrides` changes a few words of that language (`setLocale('en', { save: 'Confirm' })`). A call sets the whole language of its
 * subtree: it does not add to what an ancestor set.
 */
export function setLocale(
	locale: string | (() => string),
	overrides: Partial<ViracochaStrings> = {}
): void {
	const get = typeof locale === 'function' ? locale : () => locale;
	const changes = Object.keys(overrides).length > 0;
	let last: ViracochaStrings | undefined;
	let merged: ViracochaStrings;
	setContext<I18nContext>(KEY, {
		strings: () => {
			const language = stringsFor(get());
			if (!changes) return language;
			if (language !== last) {
				last = language;
				merged = { ...language, ...overrides };
			}
			return merged;
		},
		locale: get
	});
}

/** The language of this component tree, for `Intl` and for anything of yours that depends on it. */
export function getLocale(): string {
	return read()?.locale() ?? DEFAULT_LOCALE;
}

/** The strings of this component tree. They follow `setLocale` if it changes. */
export function getStrings(): ViracochaStrings {
	const context = read();
	if (!context) return es;
	// Components read this once, when they are created: going through the context each time keeps them in step with a language that changes.
	return new Proxy({} as ViracochaStrings, {
		get: (_, key) => context.strings()[key as keyof ViracochaStrings]
	});
}
