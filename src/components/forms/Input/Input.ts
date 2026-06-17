import type { HTMLInputAttributes } from 'svelte/elements';

/**
 * Props for the `<Input>` component.
 *
 * Cyberpunk-styled text input built on `cybercore-css` `.cyber-input`.
 * Supports validation state and passthrough native attributes for combobox ARIA.
 */
export interface InputProps extends Omit<
	HTMLInputAttributes,
	'class' | 'children' | 'value' | 'aria-invalid'
> {
	/**
	 * Bound input value.
	 * @default ''
	 */
	value?: string;

	/**
	 * When true, applies invalid styling and `aria-invalid`.
	 * @default false
	 */
	invalid?: boolean;

	/**
	 * Additional CSS classes merged onto the input element.
	 */
	class?: string;
}
