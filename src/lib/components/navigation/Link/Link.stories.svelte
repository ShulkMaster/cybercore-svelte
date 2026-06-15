<script module lang="ts">
	import type { LinkProps } from './Link';

	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Link from './Link.svelte';

	type StoryArgs = Omit<LinkProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Navigation/Link',
		component: Link,
		tags: ['autodocs'],
		render: template
	});
</script>

{#snippet template(args: StoryArgs)}
	{@const { label, ...props } = args}
	<Link {...props}>{label}</Link>
{/snippet}

<Story name="Internal" args={{ href: '/settings', label: 'Settings' }} />

<Story
	name="External"
	args={{ href: 'https://example.com', external: true, label: 'Documentation' }}
/>
