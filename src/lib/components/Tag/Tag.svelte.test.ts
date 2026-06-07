import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import Tag from './Tag.svelte';

import type { TagProps } from './Tag.js';

function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

function badgeRoot(screen: Awaited<ReturnType<typeof render>>, label: string) {
	const text = screen.getByText(label);
	return text.element().closest('.cyber-badge') as HTMLSpanElement;
}

describe('Tag', () => {
	it('renders filled primary by default', async () => {
		const screen = await render(Tag, {
			children: createTextSnippet('ONLINE')
		});

		await expect.element(screen.getByText('ONLINE')).toBeVisible();

		const el = badgeRoot(screen, 'ONLINE');
		expect(el.className).toContain('cyber-badge');
		expect(el.className).toContain('cyber-badge--filled');
		expect(el.className).not.toContain('cyber-badge--ghost');
		expect(el.getAttribute('data-variant')).toBe('primary');
		expect(el.getAttribute('data-mode')).toBe('filled');
	});

	it('applies variant classes and data attrs', async () => {
		const variants: Array<[TagProps['variant'], string]> = [
			['primary', ''],
			['danger', 'cyber-badge--magenta'],
			['success', 'cyber-badge--green'],
			['warning', 'cyber-badge--yellow'],
			['secondary', 'cyber-badge--chrome']
		];

		for (const [variant, expectedClass] of variants) {
			const label = (variant ?? 'primary') as string;
			const screen = await render(Tag, {
				variant,
				children: createTextSnippet(label)
			});
			const el = badgeRoot(screen, label);

			expect(el.getAttribute('data-variant')).toBe(variant ?? 'primary');
			if (expectedClass) {
				expect(el.className).toContain(expectedClass);
			}
		}
	});

	it('renders outline without filled or ghost class', async () => {
		const screen = await render(Tag, {
			outline: true,
			children: createTextSnippet('OUTLINE')
		});
		const el = badgeRoot(screen, 'OUTLINE');

		expect(el.className).not.toContain('cyber-badge--filled');
		expect(el.className).not.toContain('cyber-badge--ghost');
		expect(el.getAttribute('data-mode')).toBe('outline');

		const borderColor = getComputedStyle(el).borderColor;
		expect(borderColor).not.toBe('transparent');
		expect(borderColor).not.toBe('rgba(0, 0, 0, 0)');
	});

	it('treats filled=false as outline mode', async () => {
		const screen = await render(Tag, {
			filled: false,
			children: createTextSnippet('NOFILL')
		});
		const el = badgeRoot(screen, 'NOFILL');

		expect(el.getAttribute('data-mode')).toBe('outline');
		expect(el.className).not.toContain('cyber-badge--filled');
	});

	it('prefers outline when outline and filled conflict', async () => {
		const screen = await render(Tag, {
			outline: true,
			filled: true,
			children: createTextSnippet('CONFLICT')
		});
		const el = badgeRoot(screen, 'CONFLICT');

		expect(el.getAttribute('data-mode')).toBe('outline');
		expect(el.className).not.toContain('cyber-badge--filled');
	});

	it('applies size modifiers', async () => {
		const screen = await render(Tag, {
			size: 'small',
			children: createTextSnippet('SM')
		});
		const el = badgeRoot(screen, 'SM');

		expect(el.className).toContain('cyber-badge--sm');
		expect(el.getAttribute('data-size')).toBe('small');
	});

	it('marks disabled state', async () => {
		const screen = await render(Tag, {
			disabled: true,
			children: createTextSnippet('OFF')
		});
		const el = badgeRoot(screen, 'OFF');

		expect(el.getAttribute('data-disabled')).toBe('true');
		expect(el.getAttribute('aria-disabled')).toBe('true');
	});
});
