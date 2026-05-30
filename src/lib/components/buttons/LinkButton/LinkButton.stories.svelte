<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import LinkButton from './LinkButton.svelte';

	const { Story } = defineMeta({
		title: 'Buttons/LinkButton',
		component: LinkButton,
		tags: ['autodocs']
	});
</script>

<!--
  LinkButton – anchor styled as a cyberpunk button.
  Visited link color is automatically derived per-variant using the data-variant attribute + :visited selectors.
  Supports the full variant / size / outline / dashed / disabled API.
-->

<Story name="Primary" args={{ href: '#', children: 'ACCESS NODE' }} />

<Story name="Danger" args={{ href: '#', variant: 'danger', children: 'ABORT SEQUENCE' }} />

<Story
	name="Success Outline"
	args={{ href: '#', variant: 'success', outline: true, children: 'VIEW LOGS' }}
/>

<Story
	name="Warning Dashed"
	args={{ href: '#', variant: 'warning', dashed: true, children: 'SYSTEM ALERT' }}
/>

<Story
	name="Secondary Disabled"
	args={{ href: '#', variant: 'secondary', disabled: true, children: 'ARCHIVED' }}
/>

<Story name="Large Primary" args={{ href: '#', size: 'large', children: 'ENTER THE GRID' }} />
