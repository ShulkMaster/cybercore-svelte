<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Button from './Button.svelte';

	const { Story } = defineMeta({
		title: 'Buttons/Button',
		component: Button,
		tags: ['autodocs']
	});
</script>

<!--
  Button – text-only action button.
  Built on cybercore-css .cyber-btn with semantic variants mapped to neon colors.
  Run `pnpm storybook` to preview interactively.
-->

<Story name="Primary" args={{ children: 'EXECUTE' }} />

<Story name="Danger" args={{ variant: 'danger', children: 'TERMINATE' }} />

<Story name="Success" args={{ variant: 'success', children: 'CONFIRM' }} />

<Story name="Warning" args={{ variant: 'warning', children: 'CAUTION' }} />

<Story name="Secondary" args={{ variant: 'secondary', children: 'CANCEL' }} />

<Story name="Outline" args={{ outline: true, children: 'OUTLINE' }} />

<Story name="Dashed" args={{ dashed: true, children: 'DASHED BORDER' }} />

<Story name="Danger Dashed" args={{ variant: 'danger', dashed: true, children: 'DANGER DASHED' }} />

<Story name="Small" args={{ size: 'small', children: 'SMALL' }} />

<Story name="Large" args={{ size: 'large', children: 'LARGE TARGET' }} />

<Story name="Disabled" args={{ disabled: true, children: 'DISABLED' }} />

<Story name="Danger Disabled" args={{ variant: 'danger', disabled: true, children: 'LOCKED' }} />
