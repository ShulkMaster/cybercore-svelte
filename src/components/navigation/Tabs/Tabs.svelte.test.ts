import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import Tabs from './Tabs.svelte';

function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

describe('Tabs', () => {
	const tabs = [
		{ id: 'info', label: 'Info' },
		{ id: 'tags', label: 'Tags' }
	];

	it('auto-selects first tab when value is empty', async () => {
		const screen = await render(Tabs, {
			tabs,
			children: createTextSnippet('Panel')
		});
		const infoTab = screen.getByRole('tab', { name: 'Info' });
		await expect.element(infoTab).toHaveAttribute('aria-selected', 'true');
	});

	it('switches active tab on click', async () => {
		const screen = await render(Tabs, {
			tabs,
			value: 'info',
			children: createTextSnippet('Panel')
		});
		await screen.getByRole('tab', { name: 'Tags' }).click();
		const tagsTab = screen.getByRole('tab', { name: 'Tags' });
		await expect.element(tagsTab).toHaveAttribute('aria-selected', 'true');
	});
});
