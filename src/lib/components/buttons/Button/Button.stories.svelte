<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Button from './Button.svelte';

	import type { ButtonProps } from './Button.js';

	type StoryArgs = Omit<ButtonProps, 'children'> & { label: string };

	const { Story } = defineMeta({
		title: 'Buttons/Button',
		component: Button,
		tags: ['autodocs'],
		render: template
	});
</script>

<!--
  Button – text-only action button.
  Built on cybercore-css .cyber-btn with semantic variants mapped to neon colors.
  Run `pnpm storybook` to preview interactively.
-->

{#snippet template(args: StoryArgs)}
	{@const { label, ...props } = args}
	<Button {...props}>{label}</Button>
{/snippet}

<Story name="Primary" args={{ label: 'EXECUTE' }} />

<Story name="Danger" args={{ variant: 'danger', label: 'TERMINATE' }} />

<Story name="Success" args={{ variant: 'success', label: 'CONFIRM' }} />

<Story name="Warning" args={{ variant: 'warning', label: 'CAUTION' }} />

<Story name="Secondary" args={{ variant: 'secondary', label: 'CANCEL' }} />

<Story name="Outline" args={{ outline: true, label: 'OUTLINE' }} />

<Story name="Dashed" args={{ dashed: true, label: 'DASHED BORDER' }} />

<Story name="Danger Dashed" args={{ variant: 'danger', dashed: true, label: 'DANGER DASHED' }} />

<Story name="Small" args={{ size: 'small', label: 'SMALL' }} />

<Story name="Large" args={{ size: 'large', label: 'LARGE TARGET' }} />

<Story name="Disabled" args={{ disabled: true, label: 'DISABLED' }} />

<Story name="Danger Disabled" args={{ variant: 'danger', disabled: true, label: 'LOCKED' }} />
