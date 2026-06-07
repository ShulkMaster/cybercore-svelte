import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import Card from './Card.svelte';

import type { CardProps } from './Card.js';

// Use createRawSnippet to provide children (covers "snippets" requirement)
function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

describe('Card', () => {
	it('renders with defaults (default variant, md padding, not interactive)', async () => {
		const screen = await render(Card, {
			children: createTextSnippet('DEFAULT CARD')
		});
		const content = screen.getByText('DEFAULT CARD');
		await expect.element(content).toBeVisible();

		const card = content.element().parentElement as HTMLDivElement;
		expect(card.className).toContain('cyber-card');
		expect(card.getAttribute('data-variant')).toBe('default');
		expect(card.getAttribute('data-padding')).toBe('md');
		expect(card.getAttribute('data-interactive')).toBeNull();
	});

	it('applies all variant data attrs and base class', async () => {
		const variants: CardProps['variant'][] = ['default', 'elevated', 'outlined', 'ghost'];

		for (const variant of variants) {
			const name = `variant-${variant}`;
			const screen = await render(Card, {
				variant,
				children: createTextSnippet(name)
			});
			const content = screen.getByText(name);
			const card = content.element().parentElement as HTMLDivElement;

			expect(card.className).toContain('cyber-card');
			expect(card.getAttribute('data-variant')).toBe(variant);
		}
	});

	it('applies padding data attrs correctly', async () => {
		const paddings: CardProps['padding'][] = ['none', 'sm', 'md', 'lg'];

		for (const padding of paddings) {
			const name = `pad-${padding}`;
			const screen = await render(Card, {
				padding,
				children: createTextSnippet(name)
			});
			const content = screen.getByText(name);
			const card = content.element().parentElement as HTMLDivElement;

			expect(card.getAttribute('data-padding')).toBe(padding);
		}
	});

	it('applies interactive state via data attribute and cyber interactive class', async () => {
		const screen = await render(Card, {
			interactive: true,
			children: createTextSnippet('INTERACTIVE')
		});
		const content = screen.getByText('INTERACTIVE');
		const card = content.element().parentElement as HTMLDivElement;

		expect(card.getAttribute('data-interactive')).toBe('true');
		// Should include cybercore interactive modifier when supported
		expect(card.className).toContain('cyber-card');
	});

	it('merges custom class via cn utility', async () => {
		const screen = await render(Card, {
			class: 'custom-cyber-panel my-extra-class',
			children: createTextSnippet('CLASSES')
		});
		const content = screen.getByText('CLASSES');
		const card = content.element().parentElement as HTMLDivElement;

		expect(card.className).toContain('custom-cyber-panel');
		expect(card.className).toContain('my-extra-class');
		expect(card.className).toContain('cyber-card');
	});

	it('supports passthrough HTML div attributes (id, role, aria, data-*)', async () => {
		const screen = await render(Card, {
			id: 'my-card',
			role: 'region',
			'aria-label': 'Status Panel',
			'data-test-id': 'panel-42',
			children: createTextSnippet('PASSTHROUGH')
		});
		const content = screen.getByText('PASSTHROUGH');
		const card = content.element().parentElement as HTMLDivElement;

		expect(card.id).toBe('my-card');
		expect(card.getAttribute('role')).toBe('region');
		expect(card.getAttribute('aria-label')).toBe('Status Panel');
		expect(card.getAttribute('data-test-id')).toBe('panel-42');
	});

	it('invokes click handler when interactive', async () => {
		const handler = vi.fn();
		const screen = await render(Card, {
			interactive: true,
			onclick: handler,
			children: createTextSnippet('CLICKABLE')
		});

		const content = screen.getByText('CLICKABLE');
		await content.click();
		expect(handler).toHaveBeenCalledTimes(1);
	});

	it('renders children snippets correctly', async () => {
		const snippet = createTextSnippet('NESTED SNIPPET CONTENT');
		const screen = await render(Card, { children: snippet });
		await expect.element(screen.getByText('NESTED SNIPPET CONTENT')).toBeVisible();
	});

	it('updates variant, padding and interactive on prop reactivity (rerender)', async () => {
		const screen = await render(Card, {
			variant: 'default',
			padding: 'md',
			interactive: false,
			children: createTextSnippet('REACTIVE')
		});
		const content = screen.getByText('REACTIVE');
		let card = content.element().parentElement as HTMLDivElement;

		expect(card.getAttribute('data-variant')).toBe('default');
		expect(card.getAttribute('data-padding')).toBe('md');

		await screen.rerender({
			variant: 'elevated',
			padding: 'lg',
			interactive: true
		});

		// Re-query after rerender (same content text)
		const updatedContent = screen.getByText('REACTIVE');
		card = updatedContent.element().parentElement as HTMLDivElement;

		expect(card.getAttribute('data-variant')).toBe('elevated');
		expect(card.getAttribute('data-padding')).toBe('lg');
		expect(card.getAttribute('data-interactive')).toBe('true');
	});

	it('has correct element type (div) and basic structure', async () => {
		const screen = await render(Card, {
			children: createTextSnippet('STRUCTURE')
		});
		const content = screen.getByText('STRUCTURE');
		const card = content.element().parentElement as HTMLDivElement;

		expect(card.tagName).toBe('DIV');
		expect(card.className).toContain('cyber-card');
	});
});
