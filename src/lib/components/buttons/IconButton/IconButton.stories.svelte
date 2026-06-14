<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import IconButton from './IconButton.svelte';

	import type { IconButtonProps } from './IconButton.js';

	type StoryArgs = Omit<IconButtonProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Buttons/IconButton',
		component: IconButton,
		tags: ['autodocs'],
		render: template
	});
</script>

<!--
  IconButton – square icon-only button.
  Same variant/size/outline/dashed/disabled API as Button.
  Children are typically a single icon (emoji or <svg>).
-->

{#snippet template(args: StoryArgs)}
	{@const { label, ...props } = args}
	<IconButton {...props}>{label}</IconButton>
{/snippet}

<Story name="Primary" args={{ label: '◉', 'aria-label': 'Primary action' }} />

<Story
	name="Danger Large"
	args={{ variant: 'danger', size: 'large', label: '⛔', 'aria-label': 'Danger' }}
/>

<Story
	name="Success Outline"
	args={{ variant: 'success', outline: true, label: '✓', 'aria-label': 'Success' }}
/>

<Story
	name="Warning Dashed"
	args={{ variant: 'warning', dashed: true, label: '⚠', 'aria-label': 'Warning' }}
/>

<Story
	name="Secondary Small"
	args={{ variant: 'secondary', size: 'small', label: '✕', 'aria-label': 'Close' }}
/>

<Story name="Disabled" args={{ disabled: true, label: '🔒', 'aria-label': 'Locked' }} />
