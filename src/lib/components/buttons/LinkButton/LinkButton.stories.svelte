<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import LinkButton from './LinkButton.svelte';

	import type { LinkButtonProps } from './LinkButton.js';

	type StoryArgs = Omit<LinkButtonProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Buttons/LinkButton',
		component: LinkButton,
		tags: ['autodocs'],
		render: template
	});
</script>

<!--
  LinkButton – anchor styled as a cyberpunk button.
  Visited link color is automatically derived per-variant using the data-variant attribute + :visited selectors.
  Supports the full variant / size / outline / dashed / disabled API.
-->

{#snippet template(args: StoryArgs)}
	{@const { label, ...props } = args}
	<LinkButton {...props}>{label}</LinkButton>
{/snippet}

<Story name="Primary" args={{ href: '#', label: 'ACCESS NODE' }} />

<Story name="Danger" args={{ href: '#', variant: 'danger', label: 'ABORT SEQUENCE' }} />

<Story
	name="Success Outline"
	args={{ href: '#', variant: 'success', outline: true, label: 'VIEW LOGS' }}
/>

<Story
	name="Warning Dashed"
	args={{ href: '#', variant: 'warning', dashed: true, label: 'SYSTEM ALERT' }}
/>

<Story
	name="Secondary Disabled"
	args={{ href: '#', variant: 'secondary', disabled: true, label: 'ARCHIVED' }}
/>

<Story name="Large Primary" args={{ href: '#', size: 'large', label: 'ENTER THE GRID' }} />
