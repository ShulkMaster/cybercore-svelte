import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import LinkButton from './LinkButton.svelte';

function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

describe('LinkButton', () => {
	it('renders as <a>, applies classes from core, supports disabled via aria-disabled', async () => {
		const screen = await render(LinkButton, {
			href: 'https://example.com',
			variant: 'secondary',
			outline: true,
			disabled: true,
			children: createTextSnippet('VISIT')
		});
		const link = screen.getByRole('link');
		await expect.element(link).toBeVisible();
		const el = link.element() as HTMLAnchorElement;
		expect(el.tagName).toBe('A');
		expect(el.className).toContain('cyber-btn--ghost');
		expect(el.getAttribute('aria-disabled')).toBe('true');
		expect(el.getAttribute('data-variant')).toBe('secondary');
	});
});
