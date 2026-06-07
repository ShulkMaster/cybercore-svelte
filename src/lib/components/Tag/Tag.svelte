<script lang="ts">
	import type { TagProps } from './Tag.js';

	import {
		computeTagClasses,
		getTagDefaults,
		resolveTagMode,
		resolveTagSize,
		resolveTagVariant
	} from './Tag.js';

	const tagDefaults = getTagDefaults();

	let {
		variant = tagDefaults.variant ?? 'primary',
		size = tagDefaults.size ?? 'default',
		outline = tagDefaults.outline ?? false,
		filled = tagDefaults.filled,
		disabled = false,
		class: className = '',
		children,
		...rest
	}: TagProps = $props();

	const resolvedVariant = $derived(resolveTagVariant(variant));
	const resolvedSize = $derived(resolveTagSize(size));
	const resolvedMode = $derived(resolveTagMode(outline, filled, tagDefaults));

	const tagClasses = $derived(computeTagClasses(variant, size, resolvedMode, className));
</script>

<span
	class={tagClasses}
	data-variant={resolvedVariant}
	data-size={resolvedSize}
	data-mode={resolvedMode}
	data-disabled={disabled || undefined}
	aria-disabled={disabled || undefined}
	{...rest}
>
	{@render children?.()}
</span>

<style lang="scss">
	.cyber-badge {
		position: relative;
		transition: box-shadow var(--transition-fast);
	}

	/* Variant accent for glow (not currentColor — filled tags use dark text) */
	.cyber-badge[data-variant='primary'] {
		--tag-accent: var(--cyber-cyan-500);
	}

	.cyber-badge[data-variant='danger'] {
		--tag-accent: var(--cyber-magenta-500);
	}

	.cyber-badge[data-variant='success'] {
		--tag-accent: var(--cyber-green-500);
	}

	.cyber-badge[data-variant='warning'] {
		--tag-accent: var(--cyber-yellow-500);
	}

	.cyber-badge[data-variant='secondary'] {
		--tag-accent: var(--cyber-chrome-400);
	}

	/* Outline — visible border, no fill */
	.cyber-badge[data-mode='outline'] {
		background: transparent;
	}

	/* Secondary — muted chrome */
	.cyber-badge[data-variant='secondary'][data-mode='outline'] {
		border-color: var(--cyber-chrome-500);
		color: var(--cyber-chrome-300);
	}

	.cyber-badge[data-variant='secondary'][data-mode='filled'] {
		border-color: var(--cyber-chrome-500);
		color: var(--cyber-void-500);
		background: var(--cyber-chrome-500);
	}

	/* Neon glow on hover — uses variant accent, works on light and dark backgrounds */
	.cyber-badge:not([data-disabled='true']):hover {
		box-shadow:
			0 0 0 1px color-mix(in srgb, var(--tag-accent) 35%, transparent),
			0 0 8px 2px color-mix(in srgb, var(--tag-accent) 55%, transparent),
			0 0 18px 6px color-mix(in srgb, var(--tag-accent) 30%, transparent);
	}

	/* Disabled — dashed border, low saturation */
	.cyber-badge[data-disabled='true'] {
		border-style: dashed;
		border-color: color-mix(in srgb, var(--tag-accent) 35%, transparent);
		color: color-mix(in srgb, var(--tag-accent) 40%, var(--cyber-chrome-500));
		background: color-mix(in srgb, var(--tag-accent) 8%, transparent);
		opacity: 0.75;
		filter: saturate(0.35);
		pointer-events: none;
		cursor: not-allowed;
	}
</style>
