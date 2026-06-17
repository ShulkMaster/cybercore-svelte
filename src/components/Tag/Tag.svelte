<script lang="ts">
	import type { TagProps } from './Tag';

	import {
		computeTagClasses,
		getTagDefaults,
		resolveTagMode,
		resolveTagSize,
		resolveTagVariant
	} from './Tag';

	const tagDefaults = getTagDefaults();

	let {
		variant = tagDefaults.variant ?? 'primary',
		size = tagDefaults.size ?? 'default',
		outline = tagDefaults.outline ?? false,
		filled = tagDefaults.filled,
		disabled = false,
		color,
		closable = false,
		onClose,
		onClick,
		class: className = '',
		children,
		...rest
	}: TagProps = $props();

	const resolvedVariant = $derived(resolveTagVariant(variant));
	const resolvedSize = $derived(resolveTagSize(size));
	const resolvedMode = $derived(resolveTagMode(outline, filled, tagDefaults));

	const tagClasses = $derived(computeTagClasses(variant, size, resolvedMode, className));
	const customColorStyle = $derived(color ? `--tag-accent: ${color}` : undefined);
	const isClickable = $derived(onClick != null && !disabled);

	function handleClick(event: MouseEvent): void {
		if (disabled) {
			return;
		}
		onClick?.(event);
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (disabled || onClick == null) {
			return;
		}
		if (event.key === 'Enter' || event.key === ' ') {
			event.preventDefault();
			onClick(event);
		}
	}

	function handleClose(event: MouseEvent): void {
		event.stopPropagation();
		onClose?.(event);
	}
</script>

<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<span
	class={tagClasses}
	data-variant={resolvedVariant}
	data-size={resolvedSize}
	data-mode={resolvedMode}
	data-disabled={disabled || undefined}
	data-custom-color={color ? '' : undefined}
	data-clickable={isClickable ? '' : undefined}
	style={customColorStyle}
	aria-disabled={disabled || undefined}
	role={isClickable ? 'button' : undefined}
	tabindex={isClickable ? 0 : undefined}
	onclick={isClickable ? handleClick : undefined}
	onkeydown={isClickable ? handleKeydown : undefined}
	{...rest}
>
	<span class="cyber-badge__content">
		<span class="cyber-badge__label">
			{@render children?.()}
		</span>
		{#if closable && !disabled}
			<button
				type="button"
				class="cyber-badge__close"
				aria-label="Remove tag"
				onclick={handleClose}
			>
				×
			</button>
		{/if}
	</span>
</span>

<style lang="scss">
	.cyber-badge {
		position: relative;
		transition: box-shadow var(--transition-fast);
	}

	.cyber-badge[data-clickable] {
		cursor: pointer;
	}

	.cyber-badge[data-clickable][aria-pressed='true'] {
		box-shadow:
			0 0 0 1px color-mix(in srgb, var(--tag-accent) 45%, transparent),
			0 0 10px 3px color-mix(in srgb, var(--tag-accent) 40%, transparent);
	}

	.cyber-badge__content {
		display: inline-flex;
		align-items: center;
		gap: 0.25rem;
		max-width: 100%;
	}

	.cyber-badge__label {
		min-width: 0;
	}

	.cyber-badge__close {
		display: inline-flex;
		flex-shrink: 0;
		align-items: center;
		justify-content: center;
		width: 1rem;
		height: 1rem;
		padding: 0;
		border: none;
		border-radius: 2px;
		font-size: 0.875rem;
		line-height: 1;
		color: inherit;
		background: color-mix(in srgb, var(--tag-accent) 20%, transparent);
		cursor: pointer;
		opacity: 0.85;
		transition:
			opacity var(--transition-fast),
			background var(--transition-fast);

		&:hover {
			opacity: 1;
			background: color-mix(in srgb, var(--tag-accent) 35%, transparent);
		}

		&:focus-visible {
			outline: 2px solid var(--cyber-cyan-500);
			outline-offset: 1px;
		}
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

	.cyber-badge[data-custom-color] {
		border-color: color-mix(in srgb, var(--tag-accent) 70%, transparent);
	}

	.cyber-badge[data-custom-color][data-mode='filled'] {
		color: var(--cyber-void-500);
		background: var(--tag-accent);
	}

	.cyber-badge[data-custom-color][data-mode='outline'] {
		color: var(--tag-accent);
		background: transparent;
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
