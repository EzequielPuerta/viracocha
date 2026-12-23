import { describe, it, expect } from 'vitest';
import { acceptsImages, isAccepted } from '$lib/components/crud/utils/files.js';
import { validateAll } from '$lib/components/crud/utils/validation.js';
import { en } from '$lib/i18n/en.js';
import type { FieldDefinition } from '$lib/types/crud/fields.js';

describe('acceptsImages', () => {
	it('is true when images are among the types', () => {
		expect(acceptsImages('image/*')).toBe(true);
		expect(acceptsImages('.pdf, .PNG')).toBe(true);
	});
	it('is false when unset or for other types only', () => {
		expect(acceptsImages(undefined)).toBe(false);
		expect(acceptsImages('.csv,.json')).toBe(false);
	});
});

describe('isAccepted', () => {
	it('matches by extension, MIME type and MIME group', () => {
		expect(isAccepted({ name: 'DATA.CSV', type: '' }, '.csv,.json')).toBe(true);
		expect(isAccepted({ name: 'a', type: 'application/json' }, 'application/json')).toBe(true);
		expect(isAccepted({ name: 'a.x', type: 'image/png' }, 'image/*')).toBe(true);
		expect(isAccepted({ name: 'data.xlsx', type: '' }, '.csv,.json')).toBe(false);
	});
});

describe('validateAll on a file field', () => {
	const fields: FieldDefinition[] = [{ attribute: 'file', type: 'file', accept: '.csv' }];
	const submit = (name: string) => {
		const fd = new FormData();
		fd.set('file', new File(name ? ['a'] : [], name));
		return validateAll(fields, fd, en);
	};

	it('flags a file of another type', () => {
		expect(submit('data.xlsx').file).toBe('file must be a file of type .csv');
	});
	it('takes an accepted file, and an empty input', () => {
		expect(submit('data.csv')).toEqual({});
		expect(submit('')).toEqual({});
	});
});
