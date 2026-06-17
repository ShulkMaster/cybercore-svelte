<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import SegmentedGauge from './SegmentedGauge.svelte';

	const { Story } = defineMeta({
		title: 'Gauges/SegmentedGauge',
		component: SegmentedGauge,
		tags: ['autodocs']
	});
</script>

<!--
  SegmentedGauge – HUD-style progress gauge using CSS grid texture (repeating gradients).
  The "new" implementation: controlled via columns/rows for density and a direct color value.
  Stories wrapped by global <CyberTheme> decorator.
-->

<Story name="Default (Empty)" args={{ value: 0, label: 'BETA ENERGY' }} />

<Story name="Quarter Filled" args={{ value: 25, label: 'BETA ENERGY', showValue: true }} />

<Story name="Half Filled" args={{ value: 50, max: 100, label: 'SHIELD', showValue: true }} />

<Story name="Full" args={{ value: 100, label: 'POWER CORE', showValue: true }} />

<Story
	name="Custom Neon Color"
	args={{ value: 68, color: '#ff00aa', label: 'THREAT LEVEL', showValue: true }}
/>

<Story
	name="High Resolution Grid"
	args={{
		value: 42,
		columns: 48,
		rows: 5,
		label: 'SCAN PROGRESS',
		showValue: true
	}}
/>

<Story
	name="Compact Grid"
	args={{ value: 3, max: 5, columns: 12, rows: 3, label: 'CHARGE', showValue: true }}
/>

<Story
	name="No Label + Value Only"
	args={{ value: 77, max: 80, showValue: true, color: '#ff00aa' }}
/>

<Story
	name="Custom Class + Large Value"
	args={{
		value: 120,
		max: 150,
		columns: 40,
		rows: 4,
		label: 'REACTOR',
		showValue: true,
		class: 'reactor-gauge'
	}}
/>
