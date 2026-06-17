<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { expect, userEvent, within } from 'storybook/test';
	import Tag from './Tag.svelte';
	import TagClosableHost from './TagClosableHost.svelte';
	import TagClickableHost from './TagClickableHost.svelte';

	import type { TagProps } from './Tag';

	type StoryArgs = Omit<TagProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Tag',
		component: Tag,
		tags: ['autodocs'],
		render: template
	});

	async function playClosableClick(context: { canvasElement: HTMLElement }) {
		const canvas = within(context.canvasElement);
		await userEvent.click(canvas.getByRole('button', { name: 'Remove tag' }));
		await expect(canvas.getByText('Close count: 1')).toBeVisible();
	}

	async function playClickableToggle(context: { canvasElement: HTMLElement }) {
		const canvas = within(context.canvasElement);
		await userEvent.click(canvas.getByText('TOGGLE ME'));
		await expect(canvas.getByText('Click count: 1')).toBeVisible();
		await expect(canvas.getByText('Pressed: yes')).toBeVisible();
	}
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

<Story name="Custom Color" args={{ color: '#7b61ff', label: 'CUSTOM' }} />

<Story name="Closable" args={{ closable: true, label: 'REMOVABLE' }} />

<Story
	name="Closable Wrapped Label"
	args={{
		closable: true,
		label: 'LONG TAG LABEL THAT WRAPS ON NARROW VIEWPORTS'
	}}
/>

<Story name="Closable Interaction" asChild play={playClosableClick}>
	<TagClosableHost />
</Story>

<Story name="Clickable Toggle" asChild play={playClickableToggle}>
	<TagClickableHost />
</Story>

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
