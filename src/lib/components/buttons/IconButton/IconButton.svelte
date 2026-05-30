<script lang="ts">
	import type { IconButtonProps } from './IconButton.js';
	import type { CyberDefaults } from '$lib/types.js';

	import { getContext } from 'svelte';
	import { cn } from '$lib/utils/cn.js';


	const cyberDefaults =
		(getContext('cyber:defaults') as CyberDefaults) || {};
	const buttonDefaults = cyberDefaults.button || {};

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

	const variantClassMap: Record<string, string> = {
		primary: '',
		danger: 'cyber-btn--magenta',
		success: 'cyber-btn--green',
		warning: 'cyber-btn--yellow',
		secondary: ''
	};

	const sizeClassMap: Record<string, string> = {
		small: 'cyber-btn--sm',
		default: '',
		large: 'cyber-btn--lg'
	};

	const resolvedVariant = variant ?? 'primary';
	const resolvedSize = size ?? 'default';

	const buttonClasses = cn(
		'cyber-btn',
		variantClassMap[resolvedVariant],
		sizeClassMap[resolvedSize],
		(outline || dashed) && 'cyber-btn--ghost',
		dashed && 'cyber-btn--dashed',
		className
	);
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
