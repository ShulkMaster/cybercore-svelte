import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import Typography from './Typography.svelte';

function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

describe('Typography', () => {
	it('renders title variant with correct tag', async () => {
		const screen = await render(Typography, {
			level: 4,
			variant: 'title',
			id: 'modal-title',
			children: createTextSnippet('Dialog title')
		});
		const heading = screen.getByRole('heading', { level: 4 });
		await expect.element(heading).toBeVisible();
		const el = heading.element() as HTMLElement;
		expect(el.id).toBe('modal-title');
		expect(el.className).toContain('typography--title');
	});

	it('renders custom tag via as prop', async () => {
		const screen = await render(Typography, {
			as: 'p',
			variant: 'body',
			children: createTextSnippet('Body text')
		});
		const el = screen.getByText('Body text').element().closest('p');
		expect(el).not.toBeNull();
		expect((el as HTMLElement).className).toContain('typography--body');
	});
});
