// Reading of the HTML `accept` attribute: a comma-separated list of extensions
// (`.csv`), MIME types (`application/json`) and MIME groups (`image/*`).
const IMAGE_EXTENSIONS = ['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.avif', '.bmp', '.ico'];

function tokens(accept: string): string[] {
	return accept
		.split(',')
		.map((token) => token.trim().toLowerCase())
		.filter(Boolean);
}

/** Whether `accept` asks for images, which is what turns on a file field's preview. */
export function acceptsImages(accept: string | undefined): boolean {
	return tokens(accept ?? '').some(
		(token) => token.startsWith('image/') || IMAGE_EXTENSIONS.includes(token)
	);
}

/** Whether `file` is one of the types in `accept`, the check the browser's picker only suggests. */
export function isAccepted(file: { name: string; type: string }, accept: string): boolean {
	const list = tokens(accept);
	const name = file.name.toLowerCase();
	const type = file.type.toLowerCase();
	return (
		list.length === 0 ||
		list.some((token) => {
			if (token.startsWith('.')) return name.endsWith(token);
			if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
			return type === token;
		})
	);
}
