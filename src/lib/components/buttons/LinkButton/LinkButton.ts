import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes } from 'svelte/elements';
import type { ButtonSize, ButtonVariant } from '$lib/types.js';

/**
 * Props for the `<LinkButton>` component.
 *
 * An anchor (`<a>`) styled as a cyberpunk button.
 * Visited link color is automatically derived via `data-variant`.
 */
export interface LinkButtonProps extends Omit<
	HTMLAnchorAttributes,
	'class' | 'children' | 'href'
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
	 * Renders with ghost/outline treatment.
	 * @default false
	 */
	outline?: boolean;

	/**
	 * Forces dashed border.
	 * @default false
	 */
	dashed?: boolean;

	/**
	 * Visually disabled state (does not prevent navigation — use `aria-disabled` + logic for that).
	 */
	disabled?: boolean;

	/**
	 * Link destination.
	 */
	href?: string;

	/**
	 * Additional CSS classes.
	 */
	class?: string;

	/**
	 * Link content.
	 */
	children?: Snippet;
}

export type { ButtonSize, ButtonVariant } from '$lib/types.js';
