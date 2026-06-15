/** Toast notification visual variant. */
export type NotificationVariant = 'error' | 'info';

/** Single snackbar notification item. */
export type NotificationItem = {
	id: number;
	message: string;
	variant: NotificationVariant;
};

/**
 * Reactive notification store for {@link Snackbar}.
 *
 * Create isolated instances via {@link createNotificationStore} in tests and apps.
 */
export class NotificationStore {
	items = $state<NotificationItem[]>([]);
	private nextId = 0;

	/** Append a toast notification. */
	push(message: string, variant: NotificationVariant = 'error'): void {
		const id = this.nextId;
		this.nextId += 1;
		this.items = [...this.items, { id, message, variant }];
	}

	/** Remove a notification by id. */
	dismiss(id: number): void {
		this.items = this.items.filter((item) => item.id !== id);
	}
}

/** Create a new notification store instance. */
export function createNotificationStore(): NotificationStore {
	return new NotificationStore();
}

/** Shared default store for drop-in Snackbar usage. */
export const defaultNotificationStore = createNotificationStore();
