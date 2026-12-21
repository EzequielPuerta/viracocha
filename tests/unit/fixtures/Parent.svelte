<script lang="ts">
	import { setLocale } from '$lib/i18n/context.js';
	import Child from './Child.svelte';
	let { locale, override = false }: { locale: string | (() => string); override?: boolean } =
		$props();
	// The props are handed over once, on purpose: it is what a root layout does.
	// svelte-ignore state_referenced_locally
	setLocale(locale, override ? { edit: 'Cambiar' } : undefined);
</script>

<Child />
