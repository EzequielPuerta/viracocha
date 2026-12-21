import { describe, it, expect } from 'vitest';
import { render } from 'svelte/server';
import Parent from './fixtures/Parent.svelte';
import { availableLocales, registerLocale, stringsFor } from '../../src/lib/i18n/locales.js';
import { getLocale, getStrings } from '../../src/lib/i18n/context.js';
import { en } from '../../src/lib/i18n/en.js';
import { es } from '../../src/lib/i18n/es.js';

describe('languages', () => {
	it('come with Spanish and English', () => {
		expect(availableLocales()).toEqual(expect.arrayContaining(['es', 'en']));
		expect(stringsFor('en').save).toBe(en.save);
		expect(stringsFor('es').save).toBe(es.save);
	});

	it('can be added, falling back to Spanish for what they leave out', () => {
		registerLocale('pt', { save: 'Salvar', cancel: 'Cancelar' });
		const pt = stringsFor('pt');
		expect(pt.save).toBe('Salvar');
		expect(pt.edit).toBe(es.edit);
	});

	it('use their base language for a regional one, and their own words over it', () => {
		registerLocale('pt-BR', { save: 'Gravar' });
		expect(stringsFor('pt-BR').save).toBe('Gravar');
		expect(stringsFor('pt-BR').cancel).toBe('Cancelar');
	});

	it('are Spanish when nobody knows them', () => {
		expect(stringsFor('xx').save).toBe(es.save);
	});

	it('can be replaced', () => {
		registerLocale('pt', { save: 'Guardar' });
		expect(stringsFor('pt').save).toBe('Guardar');
	});

	it('can only be asked while a component is being created, which is where svelte keeps the context', () => {
		expect(() => getLocale()).toThrow();
		expect(() => getStrings()).toThrow();
	});
});

describe('in a component tree', () => {
	const html = (locale: string | (() => string), override = false) =>
		render(Parent, { props: { locale, override } }).body;

	it('setLocale gives every component below it that language', () => {
		expect(html('en')).toContain('Save|Edit|en');
		expect(html('es')).toContain('Guardar|Editar|es');
	});

	it('follows a language that is a function, reading it each time the page is rendered', () => {
		let current = 'es';
		const chosen = () => current;
		expect(html(chosen)).toContain('Guardar|Editar|es');
		current = 'en';
		expect(html(chosen)).toContain('Save|Edit|en');
	});

	it('setLocale takes a few words to change, over the language', () => {
		expect(html('en', true)).toContain('Save|Cambiar|en');
	});

	it('keeps the words it changes whichever language the function answers', () => {
		let current = 'en';
		const chosen = () => current;
		expect(html(chosen, true)).toContain('Save|Cambiar|en');
		current = 'es';
		expect(html(chosen, true)).toContain('Guardar|Cambiar|es');
	});

	it('use a language that was registered', () => {
		registerLocale('pt', { save: 'Salvar', edit: 'Editar!' });
		expect(html('pt')).toContain('Salvar|Editar!|pt');
	});
});
