<script lang="ts">
	import type { CardProps } from './Card.js';

	import { cn } from '$lib/utils/cn.js';

	let {
		variant = 'default',
		padding = 'md',
		interactive = false,
		class: className = '',
		children,
		...rest
	}: CardProps = $props();

	const cardClasses = $derived(
		cn('cyber-card', interactive && 'cyber-card--interactive', className)
	);
</script>

<div
	class={cardClasses}
	data-variant={variant}
	data-padding={padding}
	data-interactive={interactive || undefined}
	{...rest}
>
	{@render children?.()}
</div>

<style lang="scss">
	/* Base cyber-card already provides cut corners, brackets, bg, border via cybercore-css.
	   We augment here for our variant/padding system + elevated/ghost/outline treatments.
	   Data attributes drive the styles for predictability and no class bloat. */

	/* Padding scale (overrides cyber-card default) using design tokens */
	.cyber-card[data-padding='none'] {
		padding: 0;
	}

	.cyber-card[data-padding='sm'] {
		padding: var(--space-sm);
	}

	.cyber-card[data-padding='md'] {
		padding: var(--space-md);
	}

	.cyber-card[data-padding='lg'] {
		padding: var(--space-lg);
	}

	/* Variant: elevated — stronger depth + subtle neon lift */
	.cyber-card[data-variant='elevated'] {
		background: var(--color-bg-elevated);
		box-shadow:
			0 4px 12px rgba(0, 0, 0, 0.5),
			0 0 20px color-mix(in srgb, var(--cyber-cyan-500) 8%, transparent);
		border-color: color-mix(in srgb, var(--cyber-cyan-500) 25%, var(--color-border-default));
	}

	/* Variant: outlined — stronger visible border, more transparent fill */
	.cyber-card[data-variant='outlined'] {
		background: color-mix(in srgb, var(--color-bg-secondary) 40%, transparent);
		border: 2px solid var(--color-border-default);
		box-shadow: none;
	}

	/* Variant: ghost — minimal presence, very low opacity bg + dashed-ish border feel */
	.cyber-card[data-variant='ghost'] {
		background: color-mix(in srgb, var(--color-bg-tertiary) 15%, transparent);
		border-color: color-mix(in srgb, var(--color-border-default) 60%, transparent);
	}

	/* Interactive enhancement (augments cybercore --interactive) */
	.cyber-card[data-interactive='true'] {
		cursor: pointer;
		transition:
			transform var(--duration-normal) var(--ease-cyber),
			box-shadow var(--duration-normal) var(--ease-cyber),
			border-color var(--duration-fast) ease;

		&:hover,
		&:focus-visible {
			transform: translateY(-2px);
			border-color: var(--cyber-cyan-500);
			box-shadow:
				inset 0 0 30px color-mix(in srgb, var(--cyber-cyan-500) 8%, transparent),
				0 0 30px color-mix(in srgb, var(--cyber-cyan-500) 25%, transparent);
		}

		&:active {
			transform: translateY(0);
		}
	}

	/* Ensure content inside cards doesn't break the clip-path visual */
	.cyber-card {
		/* Prevent children from escaping rounded cut corners visually */
		overflow: hidden;
	}
</style>
