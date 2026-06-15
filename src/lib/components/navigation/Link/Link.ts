import type { Snippet } from 'svelte';
import type { HTMLAnchorAttributes } from 'svelte/elements';

/**
 * Props for the `<Link>` component.
 *
 * Cyberpunk-styled anchor. External links open in a new tab.
 * SPA routing is a consumer concern — use `use:action` via rest spread if needed.
 */
export interface LinkProps extends Omit<
	HTMLAnchorAttributes,
	'class' | 'children' | 'href' | 'target' | 'rel'
> {
	/**
	 * Link destination.
	 * @default ''
	 */
	href?: string;

	/**
	 * When true, opens in a new tab with `rel="noopener noreferrer"`.
	 * @default false
	 */
	external?: boolean;

	/**
	 * Additional CSS classes.
	 */
	class?: string;

	/**
	 * Link content.
	 */
	children?: Snippet;
}
