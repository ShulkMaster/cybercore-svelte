<script lang="ts">
	import type { LinkButtonProps } from './LinkButton.js';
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
		href,
		class: className = '',
		children,
		...rest
	}: LinkButtonProps = $props();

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

<a
	class={buttonClasses}
	{href}
	data-variant={resolvedVariant}
	data-size={resolvedSize}
	data-outline={outline || undefined}
	data-dashed={dashed || undefined}
	aria-disabled={disabled || undefined}
	{...rest}
>
	{@render children?.()}
</a>

<style lang="scss">
	.cyber-btn[data-variant='secondary'] {
		--btn-color: var(--cyber-chrome-400);
		--btn-glow: 0 0 12px rgba(116, 125, 153, 0.4);
	}

	.cyber-btn--dashed {
		border-style: dashed;
	}

	.cyber-btn[aria-disabled='true'],
	.cyber-btn[aria-disabled='true']:hover {
		opacity: 0.5;
		pointer-events: none;
		cursor: not-allowed;
	}

	.cyber-btn {
		white-space: nowrap;
		user-select: none;
		text-decoration: none;
	}
</style>
