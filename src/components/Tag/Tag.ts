import type { Snippet } from 'svelte';
import type { HTMLAttributes } from 'svelte/elements';

import { getContext } from 'svelte';

import { cn } from '$utils/cn';

/** Supported visual variants for the Tag component (aligned with Button family). */
export type TagVariant = 'primary' | 'danger' | 'success' | 'warning' | 'secondary';

/** Size scale for the Tag component. */
export type TagSize = 'small' | 'default' | 'large';

/** Visual treatment — filled (solid) or outline (border only). Mutually exclusive. */
export type TagMode = 'filled' | 'outline';

/**
 * Per-component default overrides for Tag.
 * Provide via `<CyberTheme defaults={{ tag: { ... } }}>`.
 */
export interface TagDefaults {
	variant?: TagVariant;
	size?: TagSize;
	outline?: boolean;
	filled?: boolean;
}

/**
 * Props for the `<Tag>` component.
 *
 * Decorative inline badge built on cybercore-css `.cyber-badge`.
 * Filled by default; hover adds glow only (no background sweep).
 */
export interface TagProps extends Omit<
	HTMLAttributes<HTMLSpanElement>,
	'class' | 'children' | 'onclick'
> {
	/**
	 * Visual style variant (maps to cybercore color modifiers).
	 * @default 'primary'
	 */
	variant?: TagVariant;

	/**
	 * Size of the badge.
	 * @default 'default'
	 */
	size?: TagSize;

	/**
	 * Outline treatment (transparent background, visible border).
	 * Opposite of `filled`; if both are set, `outline` wins.
	 * @default false
	 */
	outline?: boolean;

	/**
	 * Solid fill using variant color. Opposite of `outline`.
	 * @default true
	 */
	filled?: boolean;

	/**
	 * Muted dashed style with reduced saturation.
	 * @default false
	 */
	disabled?: boolean;

	/**
	 * Custom accent color (CSS color). Overrides variant accent when set.
	 */
	color?: string;

	/**
	 * Shows a close button at the end of the label (Ant Design `closable`).
	 * @default false
	 */
	closable?: boolean;

	/**
	 * Called when the close button is clicked. Parent typically removes the tag.
	 */
	onClose?: (event: MouseEvent) => void;

	/**
	 * Called when the tag label area is clicked (Ant Design `onClick`).
	 * Does not fire for close-button clicks. Keyboard activation (Enter/Space) also invokes this.
	 */
	onClick?: (event: MouseEvent | KeyboardEvent) => void;

	/**
	 * Additional CSS classes merged with internal classes.
	 */
	class?: string;

	/** Badge label content. */
	children?: Snippet;
}

/** Maps Tag variants to cybercore-css modifier classes. */
export const variantClassMap: Record<TagVariant, string> = {
	primary: '',
	danger: 'cyber-badge--magenta',
	success: 'cyber-badge--green',
	warning: 'cyber-badge--yellow',
	secondary: 'cyber-badge--chrome'
};

/** Maps Tag sizes to cybercore-css size modifier classes. */
export const sizeClassMap: Record<TagSize, string> = {
	small: 'cyber-badge--sm',
	default: '',
	large: 'cyber-badge--lg'
};

/** Reads Tag default props from `cyber:defaults` context (set by CyberTheme). */
export function getTagDefaults(): TagDefaults {
	const cyberDefaults = (getContext('cyber:defaults') as { tag?: TagDefaults }) || {};
	return cyberDefaults.tag || {};
}

/** Resolves variant with fallback to `'primary'`. */
export function resolveTagVariant(variant: TagVariant | undefined): TagVariant {
	return variant ?? 'primary';
}

/** Resolves size with fallback to `'default'`. */
export function resolveTagSize(size: TagSize | undefined): TagSize {
	return size ?? 'default';
}

/** Resolves mutually exclusive mode from `outline` / `filled` props. */
export function resolveTagMode(
	outline: boolean | undefined,
	filled: boolean | undefined,
	defaults: TagDefaults
): TagMode {
	if (outline === true) return 'outline';
	if (filled === false) return 'outline';
	if (filled === true) return 'filled';
	if (defaults.outline === true) return 'outline';
	if (defaults.filled === false) return 'outline';
	return 'filled';
}

/** Builds the full class string for the Tag root element. */
export function computeTagClasses(
	variant: TagVariant | undefined,
	size: TagSize | undefined,
	mode: TagMode,
	className: string = ''
): string {
	const resolvedVariant = resolveTagVariant(variant);
	const resolvedSize = resolveTagSize(size);

	return cn(
		'cyber-badge',
		'cyber-uppercase',
		variantClassMap[resolvedVariant],
		sizeClassMap[resolvedSize],
		mode === 'filled' && 'cyber-badge--filled',
		className
	);
}
