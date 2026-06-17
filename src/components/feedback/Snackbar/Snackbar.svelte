<script lang="ts">
	import type { SnackbarProps } from './Snackbar.js';

	import { defaultNotificationStore } from '../notificationStore.svelte.js';

	let { store = defaultNotificationStore }: SnackbarProps = $props();
</script>

<div class="snackbar-host" aria-live="polite">
	{#each store.items as item (item.id)}
		<div
			class="snackbar glass-card"
			class:snackbar--error={item.variant === 'error'}
			class:snackbar--info={item.variant === 'info'}
			role="alert"
		>
			<p class="snackbar__message cyber-text-sm">{item.message}</p>
			<button
				type="button"
				class="snackbar__dismiss"
				aria-label="Dismiss notification"
				onclick={() => store.dismiss(item.id)}
			>
				×
			</button>
		</div>
	{/each}
</div>

<style lang="scss">
	.snackbar-host {
		position: fixed;
		right: 1rem;
		bottom: 1rem;
		z-index: 1200;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		max-width: min(24rem, calc(100vw - 2rem));
		pointer-events: none;
	}

	.snackbar {
		display: flex;
		align-items: flex-start;
		gap: 0.75rem;
		padding: 0.75rem 0.85rem;
		pointer-events: auto;
		border: 1px solid rgba(255, 255, 255, 0.12);
	}

	.snackbar--error {
		border-color: color-mix(in srgb, var(--cyber-magenta, #ff00aa) 55%, transparent);
	}

	.snackbar--info {
		border-color: color-mix(in srgb, var(--primary-color, #00f3ff) 45%, transparent);
	}

	.snackbar__message {
		flex: 1;
		margin: 0;
		line-height: 1.4;
	}

	.snackbar__dismiss {
		flex-shrink: 0;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 0.15rem;
		border: none;
		background: transparent;
		color: inherit;
		cursor: pointer;
		font-size: 1.25rem;
		line-height: 1;
		opacity: 0.75;

		&:hover {
			opacity: 1;
		}
	}
</style>
