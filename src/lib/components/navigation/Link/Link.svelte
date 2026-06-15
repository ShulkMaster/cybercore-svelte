<script lang="ts">
	import type { LinkProps } from './Link.js';

	let {
		href = '',
		external = false,
		class: className = '',
		children,
		...rest
	}: LinkProps = $props();
</script>

{#if external}
	<a
		{href}
		target="_blank"
		rel="noopener noreferrer"
		class={['cyber-link', className].filter(Boolean).join(' ')}
		{...rest}
	>
		{@render children?.()}
	</a>
{:else}
	<a {href} class={['cyber-link', className].filter(Boolean).join(' ')} {...rest}>
		{@render children?.()}
	</a>
{/if}

<style lang="scss">
	.cyber-link {
		color: var(--primary-color);
		text-decoration: none;
		transition: all 0.2s;

		&:hover {
			text-shadow: 0 0 10px var(--primary-color);
			text-decoration: underline;
		}
	}
</style>
