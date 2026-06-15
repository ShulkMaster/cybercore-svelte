<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Input from './Input.svelte';

	const { Story } = defineMeta({
		title: 'Forms/Input',
		component: Input,
		tags: ['autodocs']
	});
</script>

<Story name="Default" args={{ placeholder: 'Enter value…', id: 'demo-input' }} />

<Story name="Invalid" args={{ placeholder: 'Required', invalid: true, value: 'bad' }} />

<Story name="Disabled" args={{ placeholder: 'Locked', disabled: true }} />

<Story name="Color" args={{ type: 'color', value: '#00f3ff' }} />
