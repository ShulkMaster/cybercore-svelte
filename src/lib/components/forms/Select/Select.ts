import type { HTMLSelectAttributes } from 'svelte/elements';

/** Option entry for `<Select>`. */
export type SelectOption = {
	value: string;
	label: string;
};

/**
 * Props for the `<Select>` component.
 *
 * Cyberpunk-styled dropdown with custom chevron indicator.
 */
export interface SelectProps
	extends Omit<HTMLSelectAttributes, 'class' | 'children' | 'value'> {
	/**
	 * Options rendered as `<option>` elements.
	 * @default []
	 */
	options?: SelectOption[];

	/**
	 * Bound selected value.
	 * @default ''
	 */
	value?: string;

	/**
	 * Additional CSS classes on the `<select>` element.
	 */
	class?: string;
}
