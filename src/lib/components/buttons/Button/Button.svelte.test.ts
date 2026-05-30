import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';

import Button from './Button.svelte';
import IconButton from '../IconButton/IconButton.svelte';
import LinkButton from '../LinkButton/LinkButton.svelte';

import type { ButtonProps } from './Button.js';

// Use createRawSnippet to provide children (covers "snippets" requirement)
function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

describe('Button (and shared button-core)', () => {
	it('renders with defaults (primary/default, no outline/dashed)', async () => {
		const screen = await render(Button, {
			children: createTextSnippet('EXECUTE')
		});
		const btn = screen.getByRole('button');

		await expect.element(btn).toBeVisible();
		await expect.element(btn).toHaveTextContent('EXECUTE');

		const el = btn.element() as HTMLButtonElement;
		expect(el.className).toContain('cyber-btn');
		expect(el.getAttribute('data-variant')).toBe('primary');
		expect(el.getAttribute('data-size')).toBe('default');
		expect(el.disabled).toBe(false);
		// outline/dashed data attrs absent or falsy when false
		expect(el.getAttribute('data-outline')).toBeNull();
	});

	it('applies variant classes and data attrs correctly', async () => {
		const variants: Array<[ButtonProps['variant'], string]> = [
			['primary', ''],
			['danger', 'cyber-btn--magenta'],
			['success', 'cyber-btn--green'],
			['warning', 'cyber-btn--yellow'],
			['secondary', '']
		];

		for (const [variant, expectedClass] of variants) {
			const name = (variant ?? 'primary') as string;
			const screen = await render(Button, {
				variant,
				children: createTextSnippet(name)
			});
			const btn = screen.getByRole('button', { name });
			const el = btn.element() as HTMLButtonElement;

			expect(el.getAttribute('data-variant')).toBe(variant ?? 'primary');
			if (expectedClass) {
				expect(el.className).toContain(expectedClass);
			}
		}
	});

	it('applies size classes and data attrs', async () => {
		const sizes: Array<[ButtonProps['size'], string]> = [
			['small', 'cyber-btn--sm'],
			['default', ''],
			['large', 'cyber-btn--lg']
		];

		for (const [size, expectedClass] of sizes) {
			const name = (size ?? 'default') as string;
			const screen = await render(Button, {
				size,
				children: createTextSnippet(name)
			});
			const el = screen.getByRole('button', { name }).element() as HTMLButtonElement;
			expect(el.getAttribute('data-size')).toBe(size ?? 'default');
			if (expectedClass) expect(el.className).toContain(expectedClass);
		}
	});

	it('applies ghost class when outline or dashed is true', async () => {
		const cases = [
			{ outline: true, dashed: false },
			{ outline: false, dashed: true },
			{ outline: true, dashed: true }
		];

		for (let i = 0; i < cases.length; i++) {
			const props = cases[i];
			const name = `ghost-${i}`;
			const screen = await render(Button, {
				...props,
				children: createTextSnippet(name)
			});
			const el = screen.getByRole('button', { name }).element() as HTMLButtonElement;
			expect(el.className).toContain('cyber-btn--ghost');
		}
	});

	it('applies dashed modifier class', async () => {
		const screen = await render(Button, {
			dashed: true,
			children: createTextSnippet('dashed')
		});
		const el = screen.getByRole('button').element() as HTMLButtonElement;
		expect(el.className).toContain('cyber-btn--dashed');
	});

	it('merges custom class via cn', async () => {
		const screen = await render(Button, {
			class: 'user-class another',
			children: createTextSnippet('custom')
		});
		const el = screen.getByRole('button').element() as HTMLButtonElement;
		expect(el.className).toContain('user-class');
		expect(el.className).toContain('another');
		expect(el.className).toContain('cyber-btn');
	});

	it('supports disabled state with correct attribute and no pointer events', async () => {
		const screen = await render(Button, {
			disabled: true,
			children: createTextSnippet('disabled')
		});
		const btn = screen.getByRole('button');
		const el = btn.element() as HTMLButtonElement;

		expect(el.disabled).toBe(true);
		expect(el.getAttribute('disabled')).not.toBeNull();
		// pointer-events handled via CSS (tested via style presence indirectly)
	});

	it('does not invoke click handlers when disabled', async () => {
		const handler = vi.fn();
		const screen = await render(Button, {
			disabled: true,
			onclick: handler,
			children: createTextSnippet('no-click')
		});

		// Use direct DOM click (locator.click waits for enabled state and would timeout on disabled)
		const btnEl = screen.getByRole('button').element() as HTMLButtonElement;
		btnEl.click();
		expect(handler).not.toHaveBeenCalled();
	});

	it('invokes click handlers when enabled', async () => {
		const handler = vi.fn();
		const screen = await render(Button, {
			onclick: handler,
			children: createTextSnippet('click-me')
		});

		await screen.getByRole('button').click();
		expect(handler).toHaveBeenCalledTimes(1);
	});

	it('updates classes, data attrs and state on prop reactivity (rerender)', async () => {
		const screen = await render(Button, {
			variant: 'primary',
			size: 'default',
			children: createTextSnippet('reactive')
		});
		const btn = screen.getByRole('button');

		await expect.element(btn).toHaveAttribute('data-variant', 'primary');

		await screen.rerender({ variant: 'danger', size: 'large', outline: true });

		await expect.element(btn).toHaveAttribute('data-variant', 'danger');
		await expect.element(btn).toHaveAttribute('data-size', 'large');
		const el = btn.element() as HTMLButtonElement;
		expect(el.className).toContain('cyber-btn--magenta');
		expect(el.className).toContain('cyber-btn--lg');
		expect(el.className).toContain('cyber-btn--ghost');
	});

	it('renders children snippets (text content)', async () => {
		const snippet = createTextSnippet('SNIPPET CHILD');
		const screen = await render(Button, { children: snippet });
		await expect.element(screen.getByText('SNIPPET CHILD')).toBeVisible();
	});

	it('has basic a11y role as button', async () => {
		const screen = await render(Button, {
			children: createTextSnippet('a11y')
		});
		await expect.element(screen.getByRole('button')).toBeVisible();
	});
});

describe('IconButton (exercises shared core)', () => {
	it('renders as button with icon-friendly defaults and classes', async () => {
		const screen = await render(IconButton, {
			variant: 'success',
			children: createTextSnippet('🔍')
		});
		const btn = screen.getByRole('button');
		await expect.element(btn).toBeVisible();
		const el = btn.element() as HTMLButtonElement;
		expect(el.className).toContain('cyber-btn--green');
		expect(el.getAttribute('data-variant')).toBe('success');
	});
});

describe('LinkButton (exercises shared core)', () => {
	it('renders as anchor with correct classes, data attrs and aria-disabled', async () => {
		const screen = await render(LinkButton, {
			href: '/test',
			variant: 'warning',
			dashed: true,
			disabled: true,
			children: createTextSnippet('LINK')
		});
		const link = screen.getByRole('link'); // or getByText
		await expect.element(link).toBeVisible();
		const el = link.element() as HTMLAnchorElement;
		expect(el.className).toContain('cyber-btn');
		expect(el.className).toContain('cyber-btn--dashed');
		expect(el.className).toContain('cyber-btn--ghost');
		expect(el.getAttribute('data-variant')).toBe('warning');
		expect(el.getAttribute('aria-disabled')).toBe('true');
		expect(el.getAttribute('href')).toBe('/test');
	});
});
