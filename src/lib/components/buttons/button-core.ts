import type { ButtonDefaults, ButtonSize, ButtonVariant, CyberDefaults } from '$lib/types.js';

import { getContext } from 'svelte';

import { cn } from '$lib/utils/cn.js';

/**
 * Internal-only shared logic for the Button family (Button, IconButton, LinkButton).
 *
 * - Context defaults merging from CyberTheme
 * - Variant/size class maps
 * - Resolved defaults + class computation (cn + ghost/dashed rules)
 *
 * This file MUST NOT be exported from buttons/index.ts or any public barrel.
 * It is implementation detail only.
 */

export const variantClassMap: Record<ButtonVariant, string> = {
	primary: '',
	danger: 'cyber-btn--magenta',
	success: 'cyber-btn--green',
	warning: 'cyber-btn--yellow',
	secondary: ''
};

export const sizeClassMap: Record<ButtonSize, string> = {
	small: 'cyber-btn--sm',
	default: '',
	large: 'cyber-btn--lg'
};

/**
 * Read button-related defaults from the CyberTheme context (if present).
 * Must be invoked synchronously at the top of a component's <script> (during init).
 */
export function getButtonDefaults(): ButtonDefaults {
	const cyberDefaults = (getContext('cyber:defaults') as CyberDefaults) || {};
	return cyberDefaults.button || {};
}

/** Apply defaulting for variant (used by class computation and data attrs). */
export function resolveButtonVariant(variant: ButtonVariant | undefined): ButtonVariant {
	return variant ?? 'primary';
}

/** Apply defaulting for size (used by class computation and data attrs). */
export function resolveButtonSize(size: ButtonSize | undefined): ButtonSize {
	return size ?? 'default';
}

/**
 * Pure computation of the final `class` string for any button-family component.
 * Centralizes the cn() call, variant/size maps, and the (outline || dashed) ghost rule + dashed rule.
 * Safe to call inside $derived().
 */
export function computeButtonClasses(
	variant: ButtonVariant | undefined,
	size: ButtonSize | undefined,
	outline: boolean | undefined,
	dashed: boolean | undefined,
	className: string = ''
): string {
	const resolvedVariant = resolveButtonVariant(variant);
	const resolvedSize = resolveButtonSize(size);

	return cn(
		'cyber-btn',
		variantClassMap[resolvedVariant],
		sizeClassMap[resolvedSize],
		(outline || dashed) && 'cyber-btn--ghost',
		dashed && 'cyber-btn--dashed',
		className
	);
}
