import type { TagDefaults } from './components/Tag/Tag.js';

/**
 * Shared type definitions for the cyber-svelte design system.
 * These live in pure .ts files so that no code ever needs to import types from .svelte files.
 */

/** Supported visual variants for cyberpunk buttons and similar controls. */
export type ButtonVariant = 'primary' | 'danger' | 'success' | 'warning' | 'secondary';

/** Size scale used across interactive components. */
export type ButtonSize = 'small' | 'default' | 'large';

/**
 * Default prop values that can be provided globally via <CyberTheme defaults={...}>.
 * Extend this interface as new components are added to the system.
 */
export interface CyberDefaults {
	button?: {
		variant?: ButtonVariant;
		size?: ButtonSize;
		outline?: boolean;
		dashed?: boolean;
	};
	tag?: TagDefaults;
}

/**
 * Per-component default overrides for the Button family.
 * Kept separate for clarity when extending CyberDefaults in the future.
 */
export interface ButtonDefaults {
	variant?: ButtonVariant;
	size?: ButtonSize;
	outline?: boolean;
	dashed?: boolean;
}

/**
 * Props for the <CyberTheme> component itself.
 */
export interface CyberThemeProps {
	/**
	 * Override cybercore-css design tokens / CSS variables globally.
	 * These are applied on the client via document.documentElement.style.
	 * Example: { '--cyber-cyan-500': '#00ff9f' }
	 */
	vars?: Record<string, string>;

	/**
	 * Provide default prop values for components via context.
	 * Currently supported: `button`, `tag`
	 */
	defaults?: CyberDefaults;

	children?: import('svelte').Snippet;
}
