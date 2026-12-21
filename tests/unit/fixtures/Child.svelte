<script lang="ts">
	import { getLocale, getStrings } from '$lib/i18n/context.js';
	const s = getStrings();
	const locale = getLocale();
</script>

<p>{s.save}|{s.edit}|{locale}</p>
