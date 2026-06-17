import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

/**
 * Visual style variants for the Card component.
 * - `default`: Standard cyberpunk container with cut corners and bracket accents (from cybercore-css).
 * - `elevated`: Enhanced depth with stronger glow/shadow treatment.
 * - `outlined`: Emphasized border treatment, reduced background.
 * - `ghost`: Minimal / highly transparent treatment.
 */
export type CardVariant = 'default' | 'elevated' | 'outlined' | 'ghost';

/**
 * Padding scale for Card content area.
 * Uses cybercore spacing tokens under the hood (augmented via data attributes).
 */
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

/**
 * Props for the `<Card>` component.
 *
 * A versatile cyberpunk-styled container primitive built on top of `cybercore-css .cyber-card`.
 * Provides cut-corner aesthetics, optional bracket decorations, hover states, and flexible padding.
 *
 * Use for panels, info boxes, HUD elements, modal content areas, etc.
 */
export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'class' | 'children'> {
	/**
	 * Visual style variant.
	 * @default 'default'
	 */
	variant?: CardVariant;

	/**
	 * Amount of internal padding applied to the card body.
	 * @default 'md'
	 */
	padding?: CardPadding;

	/**
	 * When true, the card becomes interactive: adds hover/focus affordances,
	 * pointer cursor, and transition effects (maps to cybercore interactive styles where applicable).
	 * @default false
	 */
	interactive?: boolean;

	/**
	 * Additional CSS classes. These are merged with the component's internal classes
	 * (cyber-card + variant/padding modifiers) using the cn utility.
	 */
	class?: string;

	/**
	 * Card content. Supports text, nested components, or complex snippets.
	 */
	children?: Snippet;
}
