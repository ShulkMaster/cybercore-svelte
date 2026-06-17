<script lang="ts">
	import type { TabsProps } from './Tabs.js';

	let { tabs, value = $bindable(''), children }: TabsProps = $props();

	$effect(() => {
		if (!value && tabs.length > 0) {
			value = tabs[0]!.id;
		}
	});
</script>

<div class="tabs">
	<div class="tabs__list cyber-flex cyber-gap-xs cyber-mb-md" role="tablist">
		{#each tabs as tab (tab.id)}
			<button
				type="button"
				role="tab"
				class="cyber-btn cyber-btn--sm cyber-btn--ghost tabs__trigger"
				class:tabs__trigger--active={value === tab.id}
				aria-selected={value === tab.id}
				onclick={() => (value = tab.id)}
			>
				{tab.label}
			</button>
		{/each}
	</div>
	<div class="tabs__panel" role="tabpanel">
		{@render children?.()}
	</div>
</div>

<style lang="scss">
	.tabs__trigger {
		opacity: 0.6;
		text-transform: uppercase;
		font-size: 0.75rem;
		letter-spacing: 0.05em;
	}

	.tabs__trigger.tabs__trigger--active {
		opacity: 1;
		color: var(--primary-color, #00f3ff);
		border-color: var(--primary-color, #00f3ff);
	}
</style>
