<script lang="ts">
	import type { TypographyProps } from './Typography.js';

	let {
		level = 4,
		as,
		variant,
		id,
		class: className = '',
		children
	}: TypographyProps = $props();

	const tag = $derived(as ?? `h${level}`);
</script>

<svelte:element
	this={tag}
	{id}
	class={[
		'typography',
		`typography--h${level}`,
		variant != null ? `typography--${variant}` : '',
		className
	]
		.filter(Boolean)
		.join(' ')}
>
	{@render children?.()}
</svelte:element>

<style lang="scss">
	.typography {
		margin: 0;
		line-height: 1.3;
		color: var(--text-color);
	}

	.typography--h1 {
		font-size: 1.5rem;
		font-weight: 700;
	}

	.typography--h2 {
		font-size: 1.25rem;
		font-weight: 700;
	}

	.typography--h3 {
		font-size: 1.125rem;
		font-weight: 700;
	}

	.typography--h4 {
		font-size: 1rem;
		font-weight: 600;
	}

	.typography--h5 {
		font-size: 0.875rem;
		font-weight: 600;
	}

	.typography--h6 {
		font-size: 0.8rem;
		font-weight: 500;
	}

	.typography--title {
		text-transform: uppercase;
		color: var(--cyber-cyan, #00f3ff);
	}

	.typography--body {
		font-size: 0.875rem;
		font-weight: 400;
		line-height: 1.45;
	}

	.typography--label {
		font-size: 0.8rem;
		font-weight: 500;
		text-transform: uppercase;
		opacity: 0.8;
	}
</style>
