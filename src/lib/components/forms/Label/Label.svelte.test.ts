import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import Label from './Label.svelte';

function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

describe('Label', () => {
	it('renders label text with for attribute', async () => {
		const screen = await render(Label, {
			forId: 'username',
			children: createTextSnippet('Username')
		});
		const label = screen.getByText('Username').element().closest('label');
		expect(label).not.toBeNull();
		const el = label as HTMLLabelElement;
		expect(el.getAttribute('for')).toBe('username');
		expect(el.className).toContain('cyber-label');
	});
});
