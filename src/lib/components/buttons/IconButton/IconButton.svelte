<script lang="ts">
	import type { IconButtonProps } from './IconButton.js';

	import {
		computeButtonClasses,
		getButtonDefaults,
		resolveButtonSize,
		resolveButtonVariant
	} from '../button-core.js';

	const buttonDefaults = getButtonDefaults();

	let {
		variant = buttonDefaults.variant ?? 'primary',
		size = buttonDefaults.size ?? 'default',
		outline = buttonDefaults.outline ?? false,
		dashed = buttonDefaults.dashed ?? false,
		disabled = false,
		class: className = '',
		children,
		...rest
	}: IconButtonProps = $props();

	const resolvedVariant = $derived(resolveButtonVariant(variant));
	const resolvedSize = $derived(resolveButtonSize(size));

	const buttonClasses = $derived(computeButtonClasses(variant, size, outline, dashed, className));
</script>

<button
	class={buttonClasses}
	{disabled}
	data-variant={resolvedVariant}
	data-size={resolvedSize}
	data-outline={outline || undefined}
	data-dashed={dashed || undefined}
	{...rest}
>
	{@render children?.()}
</button>

<style lang="scss">
	/* Secondary variant - muted chrome styling */
	.cyber-btn[data-variant='secondary'] {
		--btn-color: var(--cyber-chrome-400);
		--btn-glow: 0 0 12px rgba(116, 125, 153, 0.4);
	}

	.cyber-btn--dashed {
		border-style: dashed;
	}

	.cyber-btn:disabled,
	.cyber-btn[disabled] {
		opacity: 0.4;
		cursor: not-allowed;
		pointer-events: none;
		filter: grayscale(40%);
	}

	.cyber-btn {
		white-space: nowrap;
		user-select: none;
	}
</style>
