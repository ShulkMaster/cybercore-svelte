import type { Snippet } from 'svelte';

/**
 * Props for the `<Label>` component.
 *
 * Form field label with cyberpunk uppercase styling.
 */
export interface LabelProps {
	/**
	 * ID of the associated form control (maps to HTML `for` attribute).
	 * @default ''
	 */
	forId?: string;

	/**
	 * Label content.
	 */
	children?: Snippet;
}
