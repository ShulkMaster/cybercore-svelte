<script module lang="ts">
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import { expect, userEvent, waitFor } from 'storybook/test';
	import Modal from './Modal.svelte';
	import ModalInteractiveHost from './ModalInteractiveHost.svelte';

	import type { ModalProps } from './Modal.js';

	type StoryArgs = Omit<ModalProps, 'children'> & { body: string };

	const { Story } = defineMeta({
		title: 'Overlays/Modal',
		component: Modal,
		tags: ['autodocs'],
		render: template
	});

	async function playDismissOk(context: { canvasElement: HTMLElement }) {
		const doc = context.canvasElement.ownerDocument;
		const okButton = doc.querySelector(
			'.cyber-modal__footer .cyber-btn:last-of-type'
		) as HTMLButtonElement | null;
		expect(okButton?.textContent).toBe('OK');
		await userEvent.click(okButton!);
		await waitFor(() => {
			expect(doc.querySelector('dialog[open]')).toBeNull();
		});
	}
</script>

{#snippet template(args: StoryArgs)}
	{@const { body, ...props } = args}
	<Modal {...props}>{body}</Modal>
{/snippet}

<Story
	name="Default Open"
	args={{ open: true, title: 'SYSTEM ALERT', body: 'Connection established to remote node.' }}
/>

<Story
	name="Large"
	args={{
		open: true,
		title: 'DATA EXPORT',
		size: 'lg',
		body: 'Exporting 12,400 records to secure archive…'
	}}
/>

<Story
	name="Custom Width"
	args={{
		open: true,
		title: 'CUSTOM PANEL',
		width: 640,
		body: 'Panel width set via Ant-style width prop (640px).'
	}}
/>

<Story
	name="No Mask Close"
	args={{
		open: true,
		title: 'LOCKED DIALOG',
		maskClosable: false,
		body: 'Backdrop clicks do not dismiss this modal.'
	}}
/>

<Story
	name="Confirm Loading"
	args={{
		open: true,
		title: 'PROCESSING',
		confirmLoading: true,
		okText: 'SUBMIT',
		body: 'Primary action disabled while confirmLoading is true.'
	}}
/>

<Story
	name="No Footer"
	args={{
		open: true,
		title: 'HEADER ONLY',
		footer: null,
		body: 'Footer hidden with footer={null}.'
	}}
/>

<Story name="Overflow Dropdown Demo" asChild>
	<Modal open={true} title="AUTOCOMPLETE DEMO">
		<div style="position: relative;">
			<label for="demo-input">Search nodes</label>
			<input id="demo-input" type="text" placeholder="Type to search…" style="width: 100%;" />
			<ul
				style="position: absolute; top: calc(100% + 4px); left: 0; right: 0; z-index: 10; margin: 0; padding: 0.5rem; list-style: none; background: var(--color-bg-secondary); border: 1px solid var(--color-border-default);"
			>
				<li>Node Alpha</li>
				<li>Node Beta</li>
				<li>Node Gamma</li>
			</ul>
		</div>
	</Modal>
</Story>

<Story name="Interactive OK Dismiss" asChild play={playDismissOk}>
	<ModalInteractiveHost />
</Story>
