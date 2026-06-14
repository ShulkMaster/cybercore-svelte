<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Card from './Card.svelte';

	import type { CardProps } from './Card.js';

	type StoryArgs = Omit<CardProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Cards/Card',
		component: Card,
		tags: ['autodocs'],
		render: template
	});
</script>

<!--
  Card – cyberpunk container primitive.
  Built on cybercore-css .cyber-card (cut corners, bracket accents) with
  additional variants, padding control, and interactive states.
  All stories automatically receive <CyberTheme> via global decorator.
-->

{#snippet template(args: StoryArgs)}
	{@const { label, ...props } = args}
	<Card {...props}>{label}</Card>
{/snippet}

<Story
	name="Default"
	args={{ label: 'Standard panel content with default styling and medium padding.' }}
/>

<Story
	name="Elevated"
	args={{
		variant: 'elevated',
		label: 'Elevated card with stronger depth and cyan-tinted lift glow.'
	}}
/>

<Story
	name="Outlined"
	args={{
		variant: 'outlined',
		label: 'Outlined treatment: stronger border, reduced background opacity.'
	}}
/>

<Story
	name="Ghost"
	args={{
		variant: 'ghost',
		label: 'Ghost / minimal treatment for subtle HUD overlays or secondary panels.'
	}}
/>

<Story
	name="Small Padding"
	args={{ padding: 'sm', label: 'Compact card using sm padding (good for tight HUD clusters).' }}
/>

<Story
	name="Large Padding"
	args={{ padding: 'lg', label: 'Spacious card with lg padding for emphasis areas.' }}
/>

<Story
	name="No Padding"
	args={{
		padding: 'none',
		label: 'Zero padding — use when you control internal layout completely.'
	}}
/>

<Story
	name="Interactive"
	args={{
		interactive: true,
		label: 'Hover or focus this card. It lifts with neon cyan glow and pointer affordance.'
	}}
/>

<Story
	name="Interactive Elevated"
	args={{
		variant: 'elevated',
		interactive: true,
		padding: 'lg',
		label: 'Elevated + interactive combination — common for selectable dashboard tiles.'
	}}
/>

<Story name="Custom Class + Nested Content" asChild>
	<Card class="custom-demo-card">
		<div
			style="font-family: var(--font-display); text-transform: uppercase; letter-spacing: 0.1em; color: var(--cyber-cyan-500); margin-bottom: 0.5rem;"
		>
			SYSTEM STATUS
		</div>
		<div style="font-size: var(--text-sm); color: var(--color-text-secondary);">
			All subsystems nominal. Threat level: <span style="color: var(--cyber-green-500);">LOW</span>
		</div>
	</Card>
</Story>
