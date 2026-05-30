import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';
import type { ButtonSize, ButtonVariant } from '$lib/types.js';

/**
 * Props for the `<IconButton>` component.
 *
 * A square, icon-only cyberpunk button. Children should typically be
 * an icon (emoji, SVG, or icon component).
 */
export interface IconButtonProps extends Omit<
	HTMLButtonAttributes,
	'class' | 'children' | 'disabled'
> {
	/**
	 * Visual style variant.
	 * @default 'primary'
	 */
	variant?: ButtonVariant;

	/**
	 * Size of the button.
	 * @default 'default'
	 */
	size?: ButtonSize;

	/**
	 * Renders the button with a ghost/outline treatment.
	 * @default false
	 */
	outline?: boolean;

	/**
	 * Forces a dashed border style.
	 * @default false
	 */
	dashed?: boolean;

	/**
	 * Disables the button.
	 * @default false
	 */
	disabled?: boolean;

	/**
	 * Additional CSS classes (merged with internal classes).
	 */
	class?: string;

	/**
	 * Icon content. Should be a single icon element.
	 */
	children?: Snippet;
}

export type { ButtonSize, ButtonVariant } from '$lib/types.js';
