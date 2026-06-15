import type { NotificationStore } from '../notificationStore.svelte.js';

/**
 * Props for the `<Snackbar>` component.
 *
 * Fixed bottom-right toast host. Pair with {@link NotificationStore}.
 */
export interface SnackbarProps {
	/**
	 * Store instance backing visible toasts.
	 * @default defaultNotificationStore from notificationStore.svelte.js
	 */
	store?: NotificationStore;
}
