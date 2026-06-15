import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import Link from './Link.svelte';

function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

describe('Link', () => {
	it('renders internal link with cyber-link class', async () => {
		const screen = await render(Link, {
			href: '/settings',
			children: createTextSnippet('Settings')
		});
		const link = screen.getByRole('link');
		await expect.element(link).toBeVisible();
		const el = link.element() as HTMLAnchorElement;
		expect(el.className).toContain('cyber-link');
		expect(el.getAttribute('href')).toBe('/settings');
		expect(el.getAttribute('target')).toBeNull();
	});

	it('renders external link with target blank', async () => {
		const screen = await render(Link, {
			href: 'https://example.com',
			external: true,
			children: createTextSnippet('Docs')
		});
		const el = screen.getByRole('link').element() as HTMLAnchorElement;
		expect(el.getAttribute('target')).toBe('_blank');
		expect(el.getAttribute('rel')).toBe('noopener noreferrer');
	});
});
