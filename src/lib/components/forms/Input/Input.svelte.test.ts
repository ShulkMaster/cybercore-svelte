import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import Input from './Input.svelte';

describe('Input', () => {
	it('renders with cyber-input class and placeholder', async () => {
		const screen = await render(Input, {
			placeholder: 'Search…',
			id: 'search'
		});
		const input = screen.getByPlaceholder('Search…');
		await expect.element(input).toBeVisible();
		const el = input.element() as HTMLInputElement;
		expect(el.className).toContain('cyber-input');
		expect(el.id).toBe('search');
	});

	it('applies invalid state with aria-invalid', async () => {
		const screen = await render(Input, { invalid: true, 'aria-label': 'field' });
		const el = screen.getByRole('textbox').element() as HTMLInputElement;
		expect(el.className).toContain('cyber-input--invalid');
		expect(el.getAttribute('aria-invalid')).toBe('true');
	});

	it('passes combobox ARIA via rest spread', async () => {
		const screen = await render(Input, {
			role: 'combobox',
			'aria-expanded': 'true',
			'aria-label': 'filter'
		});
		const el = screen.getByRole('combobox').element() as HTMLInputElement;
		expect(el.getAttribute('aria-expanded')).toBe('true');
	});

	it('supports disabled state', async () => {
		const screen = await render(Input, { disabled: true, 'aria-label': 'locked' });
		const el = screen.getByRole('textbox').element() as HTMLInputElement;
		expect(el.disabled).toBe(true);
	});
});
