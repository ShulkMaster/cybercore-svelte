<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Select from './Select.svelte';

	const options = [
		{ value: 'low', label: 'Low' },
		{ value: 'medium', label: 'Medium' },
		{ value: 'high', label: 'High' }
	];

	const { Story } = defineMeta({
		title: 'Forms/Select',
		component: Select,
		tags: ['autodocs']
	});
</script>

<Story name="Default" args={{ options, value: 'medium', id: 'level' }} />

<Story name="Disabled" args={{ options, disabled: true, value: 'low' }} />
