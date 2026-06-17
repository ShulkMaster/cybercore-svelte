<script module lang="ts">
	import type { LabelProps } from './Label';

	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Label from './Label.svelte';

	type StoryArgs = Omit<LabelProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Forms/Label',
		component: Label,
		tags: ['autodocs'],
		render: template
	});
</script>

{#snippet template(args: StoryArgs)}
	{@const { label, ...props } = args}
	<Label {...props}>{label}</Label>
{/snippet}

<Story name="Default" args={{ forId: 'field-id', label: 'Field label' }} />
