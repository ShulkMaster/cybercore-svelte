import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import IconButton from './IconButton.svelte';

function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

describe('IconButton', () => {
	it('renders correctly and accepts variants/sizes/disabled (core logic shared)', async () => {
		const screen = await render(IconButton, {
			variant: 'danger',
			size: 'small',
			disabled: true,
			children: createTextSnippet('🗑')
		});
		const btn = screen.getByRole('button');
		await expect.element(btn).toBeVisible();
		const el = btn.element() as HTMLButtonElement;
		expect(el.className).toContain('cyber-btn--magenta');
		expect(el.className).toContain('cyber-btn--sm');
		expect(el.disabled).toBe(true);
		await expect.element(btn).toHaveAttribute('data-variant', 'danger');
	});
});
