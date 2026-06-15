<script module lang="ts">
	import type { TypographyProps } from './Typography';

	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Typography from './Typography.svelte';

	type StoryArgs = Omit<TypographyProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Typography/Typography',
		component: Typography,
		tags: ['autodocs'],
		render: template
	});
</script>

{#snippet template(args: StoryArgs)}
	{@const { label, ...props } = args}
	<Typography {...props}>{label}</Typography>
{/snippet}

<Story name="Title" args={{ level: 4, variant: 'title', label: 'Section title' }} />

<Story name="Body" args={{ as: 'p', variant: 'body', label: 'Body paragraph text.' }} />

<Story name="Label" args={{ variant: 'label', label: 'Field label' }} />
