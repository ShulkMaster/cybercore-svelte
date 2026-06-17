import type { Snippet } from 'svelte';

/** Heading level scale for typography sizing. */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** Visual variant for typography styling. */
export type TypographyVariant = 'title' | 'body' | 'label';

/** HTML tag override for typography element. */
export type TypographyTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';

/**
 * Props for the `<Typography>` component.
 *
 * Semantic text with cyberpunk title/body/label variants.
 */
export interface TypographyProps {
	/**
	 * Size/weight scale (maps to `typography--h{level}` class).
	 * @default 4
	 */
	level?: HeadingLevel;

	/**
	 * HTML element to render. Defaults to `h{level}`.
	 */
	as?: TypographyTag;

	/**
	 * Visual variant (title = cyan uppercase, body, label).
	 */
	variant?: TypographyVariant;

	/**
	 * Element id attribute.
	 */
	id?: string;

	/**
	 * Additional CSS classes.
	 */
	class?: string;

	/**
	 * Text content.
	 */
	children?: Snippet;
}
