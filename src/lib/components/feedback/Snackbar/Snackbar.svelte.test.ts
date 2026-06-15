import { render } from 'vitest-browser-svelte';

import Snackbar from './Snackbar.svelte';
import { createNotificationStore } from '../notificationStore.svelte.js';

describe('Snackbar', () => {
	it('renders pushed notifications and dismisses on click', async () => {
		const store = createNotificationStore();
		store.push('Something failed', 'error');
		store.push('Saved', 'info');

		const screen = await render(Snackbar, { store });
		await expect.element(screen.getByText('Something failed')).toBeVisible();
		await expect.element(screen.getByText('Saved')).toBeVisible();

		await screen
			.getByRole('alert')
			.filter({ hasText: 'Something failed' })
			.getByLabelText('Dismiss notification')
			.click();
		expect(store.items).toHaveLength(1);
	});

	it('applies error variant class', async () => {
		const store = createNotificationStore();
		store.push('Error message', 'error');
		const screen = await render(Snackbar, { store });
		const alert = screen.getByRole('alert');
		const el = alert.element() as HTMLElement;
		expect(el.className).toContain('snackbar--error');
	});
});
