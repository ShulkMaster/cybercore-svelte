<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Snackbar from './Snackbar.svelte';
	import { createNotificationStore } from '../notificationStore.svelte.js';

	const store = createNotificationStore();
	store.push('Tag deleted successfully', 'info');
	store.push('Failed to save tag type', 'error');

	const { Story } = defineMeta({
		title: 'Feedback/Snackbar',
		component: Snackbar,
		tags: ['autodocs']
	});
</script>

<Story name="With toasts" asChild>
	<Snackbar {store} />
</Story>
