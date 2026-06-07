<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Tag from './Tag.svelte';

	import type { TagProps } from './Tag.js';

	type StoryArgs = Omit<TagProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Tag',
		component: Tag,
		tags: ['autodocs'],
		render: template
	});
</script>

{#snippet template(args: StoryArgs)}
	{@const { label, ...props } = args}
	<Tag {...props}>{label}</Tag>
{/snippet}

<Story name="Primary Filled" args={{ label: 'ONLINE' }} />

<Story name="Danger" args={{ variant: 'danger', label: 'ALERT' }} />

<Story name="Success" args={{ variant: 'success', label: 'READY' }} />

<Story name="Warning" args={{ variant: 'warning', label: 'VERSION 1.0.4' }} />

<Story name="Secondary" args={{ variant: 'secondary', label: 'LOADING' }} />

<Story name="Outline" args={{ outline: true, label: 'IMG' }} />

<Story name="Small" args={{ size: 'small', label: 'SM' }} />

<Story name="Large" args={{ size: 'large', label: 'LARGE' }} />

<Story name="Disabled" args={{ disabled: true, label: 'DISABLED' }} />

<Story name="Outline Disabled" args={{ outline: true, disabled: true, label: 'LOCKED' }} />

<Story name="On Dark / Light Backgrounds" asChild>
	<div style="display: flex; flex-direction: column; gap: 1.5rem;">
		<div
			style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; padding: 1.25rem; background: #0d0e14; border-radius: 4px;"
		>
			<Tag>FILLED</Tag>
			<Tag outline>OUTLINE</Tag>
			<Tag variant="danger">DANGER</Tag>
			<Tag variant="danger" outline>DANGER OUT</Tag>
			<Tag variant="warning">WARN</Tag>
			<Tag variant="warning" outline>WARN OUT</Tag>
		</div>
		<div
			style="display: flex; flex-wrap: wrap; gap: 0.75rem; align-items: center; padding: 1.25rem; background: #f0f1f5; border-radius: 4px;"
		>
			<Tag>FILLED</Tag>
			<Tag outline>OUTLINE</Tag>
			<Tag variant="danger">DANGER</Tag>
			<Tag variant="danger" outline>DANGER OUT</Tag>
			<Tag variant="warning">WARN</Tag>
			<Tag variant="warning" outline>WARN OUT</Tag>
		</div>
	</div>
</Story>
