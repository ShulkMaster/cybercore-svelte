<script lang="ts">
	import type { ModalProps } from './Modal';

	import { computeModalClasses, formatModalWidth, resolveModalSize } from './Modal';

	import Button from '$components/buttons/Button/Button.svelte';

	let {
		open = $bindable(false),
		title,
		size = 'default',
		width,
		footer,
		okText = 'OK',
		cancelText = 'Cancel',
		onOk,
		onCancel,
		confirmLoading = false,
		closable = true,
		maskClosable = true,
		destroyOnClose = false,
		centered = true,
		afterClose,
		class: className = '',
		children
	}: ModalProps = $props();

	let dialogEl = $state<HTMLDialogElement | null>(null);

	const resolvedSize = $derived(resolveModalSize(size));
	const modalClasses = $derived(computeModalClasses(resolvedSize, className));
	const panelWidth = $derived(width !== undefined ? formatModalWidth(width) : undefined);
	const showBody = $derived(open || !destroyOnClose);
	const showDefaultFooter = $derived(footer === undefined);

	$effect(() => {
		const el = dialogEl;
		if (!el) return;

		if (open) {
			if (!el.open) el.showModal();
		} else if (el.open) {
			el.close();
		}
	});

	function handleClosed(): void {
		afterClose?.();
	}

	function handleCancel(): void {
		onCancel?.();
		open = false;
	}

	async function handleOk(): Promise<void> {
		try {
			await onOk?.();
			open = false;
		} catch {
			// Keep open when onOk rejects
		}
	}

	function handleDialogCancel(event: Event): void {
		event.preventDefault();
		handleCancel();
	}

	function handleDialogClick(event: MouseEvent): void {
		if (!maskClosable) return;
		if (event.target === dialogEl) {
			handleCancel();
		}
	}

	function handleCloseClick(): void {
		handleCancel();
	}
</script>

<dialog
	bind:this={dialogEl}
	class={modalClasses}
	class:cyber-modal--open={open}
	class:cyber-modal--centered={centered}
	aria-modal="true"
	aria-labelledby="cyber-modal-title"
	oncancel={handleDialogCancel}
	onclose={handleClosed}
	onclick={handleDialogClick}
>
	<div class="cyber-modal__dialog" style:max-width={panelWidth}>
		<header class="cyber-modal__header">
			<h2 class="cyber-modal__title" id="cyber-modal-title">{title}</h2>
			{#if closable}
				<button
					type="button"
					class="cyber-modal__close"
					aria-label="Close"
					onclick={handleCloseClick}
				>
					×
				</button>
			{/if}
		</header>

		<div class="cyber-modal__body">
			{#if showBody}
				<div class="cyber-modal__body-scroll">
					{@render children?.()}
				</div>
			{/if}
		</div>

		{#if footer === null}
			<!-- hidden -->
		{:else if footer}
			<footer class="cyber-modal__footer">
				{@render footer()}
			</footer>
		{:else if showDefaultFooter}
			<footer class="cyber-modal__footer">
				<Button variant="secondary" outline onclick={handleCancel}>{cancelText}</Button>
				<Button disabled={confirmLoading} onclick={handleOk}>{okText}</Button>
			</footer>
		{/if}
	</div>
</dialog>

<style lang="scss">
	.cyber-modal {
		--modal-accent: var(--cyber-cyan-500);

		border: none;
		padding: var(--space-md);
		margin: auto;
		max-width: none;
		max-height: none;
		width: 100%;
		height: 100%;
		overflow: visible;
		color: inherit;
		background: transparent;
	}

	.cyber-modal::backdrop {
		background: color-mix(in srgb, var(--cyber-void-500) 80%, transparent);
		-webkit-backdrop-filter: blur(8px);
		backdrop-filter: blur(8px);
	}

	.cyber-modal.cyber-modal--centered {
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.cyber-modal__dialog {
		position: relative;
		display: flex;
		flex-direction: column;
		width: 100%;
		max-width: 500px;
		max-height: calc(100vh - var(--space-xl));
		border: var(--border-thin) solid var(--color-border-default);
		background: var(--color-bg-secondary);
		box-shadow:
			0 25px 50px -12px color-mix(in srgb, var(--cyber-void-900) 80%, transparent),
			0 0 20px color-mix(in srgb, var(--modal-accent) 30%, transparent),
			0 0 40px color-mix(in srgb, var(--modal-accent) 15%, transparent);
		overflow: visible;
		clip-path: polygon(
			0 0,
			calc(100% - 20px) 0,
			100% 20px,
			100% 100%,
			20px 100%,
			0 calc(100% - 20px)
		);
	}

	.cyber-modal__dialog::before,
	.cyber-modal__dialog::after {
		content: '';
		position: absolute;
		z-index: 1;
		width: 30px;
		height: 30px;
		border: 2px solid var(--modal-accent);
		pointer-events: none;
	}

	.cyber-modal__dialog::before {
		top: -1px;
		left: -1px;
		border-right: none;
		border-bottom: none;
	}

	.cyber-modal__dialog::after {
		right: -1px;
		bottom: -1px;
		border-top: none;
		border-left: none;
	}

	.cyber-modal__header {
		display: flex;
		gap: var(--space-sm);
		align-items: center;
		padding: var(--space-md);
		border-bottom: var(--border-thin) solid var(--color-border-default);
		flex-shrink: 0;
	}

	.cyber-modal__title {
		flex: 1;
		margin: 0;
		font-family: var(--font-display);
		font-size: var(--text-lg);
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		color: var(--modal-accent);
		text-shadow: 0 0 10px color-mix(in srgb, var(--modal-accent) 60%, transparent);
	}

	.cyber-modal__close {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 2rem;
		height: 2rem;
		padding: 0;
		border: var(--border-thin) solid var(--color-border-default);
		color: var(--color-text-secondary);
		background: transparent;
		font-size: 1.25rem;
		line-height: 1;
		transition:
			color var(--transition-fast),
			border-color var(--transition-fast),
			background var(--transition-fast);
		cursor: pointer;
	}

	.cyber-modal__close:hover {
		border-color: var(--cyber-magenta-500);
		color: var(--cyber-magenta-500);
		background: color-mix(in srgb, var(--cyber-magenta-500) 10%, transparent);
	}

	.cyber-modal__close:focus-visible {
		outline: 2px solid var(--cyber-cyan-500);
		outline-offset: 2px;
	}

	.cyber-modal__body {
		flex: 1;
		min-height: 0;
		padding: var(--space-md);
		overflow: visible;
		line-height: var(--leading-relaxed);
		color: var(--color-text-secondary);
	}

	.cyber-modal__body-scroll {
		max-height: min(60vh, calc(100vh - 12rem));
		overflow-y: auto;
		overflow-x: visible;
	}

	.cyber-modal__footer {
		display: flex;
		gap: var(--space-sm);
		align-items: center;
		justify-content: flex-end;
		padding: var(--space-md);
		border-top: var(--border-thin) solid var(--color-border-default);
		flex-shrink: 0;
	}

	.cyber-modal.cyber-modal--sm .cyber-modal__dialog {
		max-width: 360px;
	}

	.cyber-modal.cyber-modal--lg .cyber-modal__dialog {
		max-width: 720px;
	}

	.cyber-modal.cyber-modal--xl .cyber-modal__dialog {
		max-width: 960px;
	}

	.cyber-modal.cyber-modal--fullscreen .cyber-modal__dialog {
		width: calc(100% - var(--space-lg));
		max-width: none;
		height: calc(100% - var(--space-lg));
		max-height: none;
	}

	.cyber-modal.cyber-modal--fullscreen .cyber-modal__body-scroll {
		max-height: none;
		flex: 1;
	}

	@media (prefers-reduced-motion: reduce) {
		.cyber-modal__dialog {
			transition: none;
		}
	}
</style>
