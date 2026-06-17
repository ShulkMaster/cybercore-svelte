import { createRawSnippet } from 'svelte';
import { render } from 'vitest-browser-svelte';
import { userEvent } from 'vitest/browser';
import { vi } from 'vitest';

import Modal from './Modal.svelte';

function createTextSnippet(text: string) {
	return createRawSnippet(() => ({
		render: () => `<span>${text}</span>`
	}));
}

function getDialog(screen: Awaited<ReturnType<typeof render>>) {
	return screen.getByRole('dialog').element() as HTMLDialogElement;
}

describe('Modal', () => {
	it('opens native dialog when open is true', async () => {
		const screen = await render(Modal, {
			open: true,
			title: 'TEST MODAL',
			children: createTextSnippet('Body content')
		});

		const dialog = getDialog(screen);
		expect(dialog.open).toBe(true);
		await expect.element(screen.getByText('Body content')).toBeVisible();
	});

	it('applies cyber-modal--open when open is true', async () => {
		const screen = await render(Modal, {
			open: true,
			title: 'OPEN CLASS',
			children: createTextSnippet('Body')
		});

		const dialog = getDialog(screen);
		expect(dialog.classList.contains('cyber-modal--open')).toBe(true);
	});

	it('removes cyber-modal--open when open is false', async () => {
		const screen = await render(Modal, {
			open: false,
			title: 'CLOSED CLASS',
			children: createTextSnippet('Body')
		});

		const dialog = getDialog(screen);
		expect(dialog.classList.contains('cyber-modal--open')).toBe(false);
	});

	it('calls onCancel when Cancel is clicked', async () => {
		const onCancel = vi.fn();
		const screen = await render(Modal, {
			open: true,
			title: 'CANCEL TEST',
			onCancel,
			children: createTextSnippet('Body')
		});

		await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
		expect(onCancel).toHaveBeenCalledTimes(1);
	});

	it('calls onOk when OK is clicked', async () => {
		const onOk = vi.fn();
		const screen = await render(Modal, {
			open: true,
			title: 'OK TEST',
			onOk,
			children: createTextSnippet('Body')
		});

		await userEvent.click(screen.getByRole('button', { name: 'OK' }));
		expect(onOk).toHaveBeenCalledTimes(1);
	});

	it('applies size modifier class', async () => {
		const screen = await render(Modal, {
			open: true,
			title: 'LARGE',
			size: 'lg',
			children: createTextSnippet('Body')
		});

		const dialog = getDialog(screen);
		expect(dialog.className).toContain('cyber-modal--lg');
	});

	it('applies custom width on panel', async () => {
		const screen = await render(Modal, {
			open: true,
			title: 'WIDTH',
			width: 640,
			children: createTextSnippet('Body')
		});

		const panel = screen
			.getByRole('dialog')
			.element()
			.querySelector('.cyber-modal__dialog') as HTMLElement;
		expect(panel.style.maxWidth).toBe('640px');
	});

	it('keeps body ancestors overflow-visible for dropdowns', async () => {
		const screen = await render(Modal, {
			open: true,
			title: 'OVERFLOW',
			children: createTextSnippet('Body')
		});

		const body = screen
			.getByRole('dialog')
			.element()
			.querySelector('.cyber-modal__body') as HTMLElement;
		const dialogPanel = screen
			.getByRole('dialog')
			.element()
			.querySelector('.cyber-modal__dialog') as HTMLElement;

		expect(getComputedStyle(body).overflow).toBe('visible');
		expect(getComputedStyle(dialogPanel).overflow).toBe('visible');
	});

	it('disables OK when confirmLoading is true', async () => {
		const screen = await render(Modal, {
			open: true,
			title: 'LOADING',
			confirmLoading: true,
			children: createTextSnippet('Body')
		});

		const ok = screen.getByRole('button', { name: 'OK' }).element() as HTMLButtonElement;
		expect(ok.disabled).toBe(true);
	});
});
