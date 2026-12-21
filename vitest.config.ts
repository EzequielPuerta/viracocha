import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vitest/config';
import { resolve } from 'path';

export default defineConfig({
	// Compiles the small components some unit tests render (`svelte/server`).
	plugins: [svelte()],
	resolve: {
		alias: {
			$lib: resolve('./src/lib'),
		},
	},
	test: {
		include: ['tests/unit/**/*.test.ts'],
		environment: 'node',
	},
});
