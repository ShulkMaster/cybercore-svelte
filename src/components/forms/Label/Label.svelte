<script lang="ts">
	import type { LabelProps } from './Label.js';

	let { forId = '', children }: LabelProps = $props();
</script>

<label for={forId} class="cyber-label cyber-uppercase">
	{@render children?.()}
</label>

<style lang="scss">
	.cyber-label {
		display: block;
		margin-bottom: 0.5rem;
		font-size: 0.8rem;
		color: var(--text-color);
		opacity: 0.8;
	}
</style>
