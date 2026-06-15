import type { Snippet } from 'svelte';

/** Tab entry for `<Tabs>`. */
export type TabItem = {
	id: string;
	label: string;
};

/**
 * Props for the `<Tabs>` component.
 *
 * Tab list with ghost button triggers. Panel content is provided via children snippet;
 * parent switches panels with `{#if}` on bound `value`.
 */
export interface TabsProps {
	/**
	 * Tab definitions (id + label).
	 */
	tabs: TabItem[];

	/**
	 * Active tab id. Auto-initializes to first tab when empty.
	 * @default ''
	 */
	value?: string;

	/**
	 * Tab panel content (parent typically branches on `value`).
	 */
	children?: Snippet;
}
