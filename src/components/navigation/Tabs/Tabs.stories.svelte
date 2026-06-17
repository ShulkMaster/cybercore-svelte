<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Tabs from './Tabs.svelte';

	const tabs = [
		{ id: 'catalog', label: 'Catalog' },
		{ id: 'types', label: 'Types' }
	];

	const { Story } = defineMeta({
		title: 'Navigation/Tabs',
		component: Tabs,
		tags: ['autodocs']
	});

	let activeTab = $state('catalog');
</script>

{#snippet panel()}
	{#if activeTab === 'catalog'}
		<p>Catalog panel content</p>
	{:else}
		<p>Types panel content</p>
	{/if}
{/snippet}

<Story name="Default" asChild>
	<Tabs {tabs} bind:value={activeTab}>
		{@render panel()}
	</Tabs>
</Story>
