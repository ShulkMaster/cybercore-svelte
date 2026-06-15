import { render } from 'vitest-browser-svelte';

import Select from './Select.svelte';

describe('Select', () => {
	const options = [
		{ value: 'all', label: 'All types' },
		{ value: 'video', label: 'Video' },
		{ value: 'image', label: 'Image' }
	];

	it('renders options and cyber-input class', async () => {
		const screen = await render(Select, {
			options,
			value: 'video',
			id: 'type-filter'
		});
		const select = screen.getByRole('combobox');
		await expect.element(select).toBeVisible();
		const el = select.element() as HTMLSelectElement;
		expect(el.className).toContain('cyber-input');
		expect(el.value).toBe('video');
	});

	it('supports disabled state', async () => {
		const screen = await render(Select, { options, disabled: true });
		const el = screen.getByRole('combobox').element() as HTMLSelectElement;
		expect(el.disabled).toBe(true);
	});
});
