import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';
import type { ButtonSize, ButtonVariant } from '$lib/types.js';

/**
 * Props for the `<Button>` component.
 *
 * A versatile cyberpunk-styled action button built on top of `cybercore-css`.
 */
export interface ButtonProps extends Omit<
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
	 * Renders the button with a ghost/outline treatment
	 * (transparent background + visible border).
	 * @default false
	 */
	outline?: boolean;

	/**
	 * Forces a dashed border style. Often combined with `outline`.
	 * @default false
	 */
	dashed?: boolean;

	/**
	 * Disables the button.
	 * @default false
	 */
	disabled?: boolean;

	/**
	 * Additional CSS classes. These are merged with the component's internal classes.
	 */
	class?: string;

	/**
	 * Button content (text, icons, etc.).
	 */
	children?: Snippet;
}

// Re-export shared types for convenience when importing from this module
export type { ButtonSize, ButtonVariant } from '$lib/types.js';
