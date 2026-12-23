<script lang="ts" generics="T extends object = Record<string, unknown>">
	import type { Snippet } from 'svelte';
	import Avatar from '$lib/components/Avatar.svelte';
	import { acceptsImages } from '$lib/components/crud/utils/files.js';
	import { fieldLabel, initials } from '$lib/components/crud/utils/misc.js';
	import type { FieldDefinition } from '$lib/types/crud/fields.js';

	let {
		field,
		record = $bindable({} as Record<string, unknown>),
		parentRecord = undefined,
		error = '',
		readonly = false,
		labelRow,
		errorRow
	}: {
		field: FieldDefinition<T>;
		record?: Record<string, unknown>;
		parentRecord?: Record<string, unknown>;
		error?: string;
		readonly?: boolean;
		labelRow: Snippet;
		errorRow: Snippet;
	} = $props();

	const name = $derived(readonly ? undefined : field.attribute);
	const saved = $derived(record[field.attribute]);
	const labelText = $derived(fieldLabel(field));
	const avatarInitials = $derived(initials(record.firstName as string, record.lastName as string));
	const fieldDisabled = $derived(field.disabled ? field.disabled(record, parentRecord) : false);

	const showPreview = $derived(acceptsImages(field.accept));

	let filePreview = $state<string | null>(null);
	const previewSrc = $derived(filePreview ?? (typeof saved === 'string' && saved ? saved : null));

	function onFileChange(e: Event & { currentTarget: HTMLInputElement }) {
		const file = e.currentTarget.files?.[0];
		if (filePreview) URL.revokeObjectURL(filePreview);
		filePreview = file && file.type.startsWith('image/') ? URL.createObjectURL(file) : null;
	}

	$effect(() => () => {
		if (filePreview) URL.revokeObjectURL(filePreview);
	});
</script>

{#if showPreview && field.preview === 'thumbnail'}
	{#if previewSrc}
		<div class="flex justify-center">
			<img src={previewSrc} alt={labelText} class="rounded-box max-h-40 max-w-full object-contain" />
		</div>
	{/if}
{:else if showPreview}
	<div class="flex justify-center">
		<Avatar
			src={previewSrc}
			text={avatarInitials}
			alt={labelText}
			class="w-20 rounded-full"
			textClass="text-xl"
		/>
	</div>
{/if}

{@render labelRow()}

{#if !readonly}
	<input
		type="file"
		id={field.attribute}
		{name}
		accept={field.accept}
		class="file-input file-input-bordered w-full"
		class:file-input-error={!!error}
		disabled={fieldDisabled}
		onchange={onFileChange}
	/>
{/if}
<!-- read-only: an image is shown by the preview above, anything else by its stored value -->
{#if readonly && !showPreview}
	<span class="text-sm">{typeof saved === 'string' ? saved : ''}</span>
{/if}

{@render errorRow()}
