<script lang="ts">
	import type { InputProps } from './Input.js';

	let {
		value = $bindable(''),
		placeholder = '',
		type = 'text',
		disabled = false,
		invalid = false,
		id = '',
		oninput,
		class: className = '',
		...rest
	}: InputProps = $props();
</script>

<input
	{id}
	{type}
	{placeholder}
	{disabled}
	bind:value
	class={['cyber-input', className].filter(Boolean).join(' ')}
	class:cyber-input--invalid={invalid}
	aria-invalid={invalid || undefined}
	{oninput}
	{...rest}
/>

<style lang="scss">
	.cyber-input--invalid {
		outline: 1px solid var(--cyber-magenta, #ff00aa);
		border-color: var(--cyber-magenta, #ff00aa);
		box-shadow: 0 0 0 1px color-mix(in srgb, var(--cyber-magenta, #ff00aa) 35%, transparent);
	}
</style>
