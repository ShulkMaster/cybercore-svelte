<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import IconButton from './IconButton.svelte';

	const { Story } = defineMeta({
		title: 'Buttons/IconButton',
		component: IconButton,
		tags: ['autodocs']
	});
</script>

<!--
  IconButton – square icon-only button.
  Same variant/size/outline/dashed/disabled API as Button.
  Children are typically a single icon (emoji or <svg>).
-->

<Story name="Primary" args={{ children: '◉', 'aria-label': 'Primary action' }} />

<Story
	name="Danger Large"
	args={{ variant: 'danger', size: 'large', children: '⛔', 'aria-label': 'Danger' }}
/>

<Story
	name="Success Outline"
	args={{ variant: 'success', outline: true, children: '✓', 'aria-label': 'Success' }}
/>

<Story
	name="Warning Dashed"
	args={{ variant: 'warning', dashed: true, children: '⚠', 'aria-label': 'Warning' }}
/>

<Story
	name="Secondary Small"
	args={{ variant: 'secondary', size: 'small', children: '✕', 'aria-label': 'Close' }}
/>

<Story name="Disabled" args={{ disabled: true, children: '🔒', 'aria-label': 'Locked' }} />
