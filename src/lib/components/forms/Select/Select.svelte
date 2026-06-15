<script lang="ts">
	import type { SelectProps } from './Select.js';

	let {
		options = [],
		value = $bindable(''),
		id = '',
		disabled = false,
		class: className = '',
		...rest
	}: SelectProps = $props();
</script>

<div class="cyber-field">
	<select
		{id}
		bind:value
		{disabled}
		class={['cyber-input', className].filter(Boolean).join(' ')}
		{...rest}
	>
		{#each options as option (option.value)}
			<option value={option.value}>{option.label}</option>
		{/each}
	</select>
</div>

<style lang="scss">
	select.cyber-input {
		appearance: none;
		cursor: pointer;

		option {
			background: var(--bg-color);
			color: var(--text-color);
		}
	}

	.cyber-field {
		position: relative;

		&::after {
			content: '▼';
			position: absolute;
			right: 1rem;
			top: 50%;
			transform: translateY(-50%);
			font-size: 0.6rem;
			pointer-events: none;
			opacity: 0.5;
		}
	}
</style>
