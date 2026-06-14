import type { Snippet } from 'svelte';

/** Preset modal widths aligned with cybercore modal size modifiers. */
export type ModalSize = 'sm' | 'default' | 'lg' | 'xl' | 'fullscreen';

/**
 * Props for the `<Modal>` component.
 *
 * Ant Design–inspired API on a native `<dialog>` shell. See `docs/ANT_DESIGN_API.md`.
 */
export interface ModalProps {
	/**
	 * Whether the modal is visible. Use `bind:open` for local state.
	 * @default false
	 */
	open?: boolean;

	/** Modal title shown in the header. */
	title: string;

	/**
	 * Preset width tier. Ignored when `width` is set.
	 * @default 'default'
	 */
	size?: ModalSize;

	/**
	 * Custom max width (Ant Design `width`). Number values are treated as pixels.
	 */
	width?: string | number;

	/**
	 * Footer snippet. `undefined` renders default OK/Cancel; `null` hides the footer.
	 */
	footer?: Snippet | null;

	/**
	 * Label for the primary footer action.
	 * @default 'OK'
	 */
	okText?: string;

	/**
	 * Label for the cancel footer action.
	 * @default 'Cancel'
	 */
	cancelText?: string;

	/** Called when the primary action is clicked. Modal closes when the promise resolves. */
	onOk?: () => void | Promise<void>;

	/** Called on Cancel, Escape, close button, or mask click (when enabled). */
	onCancel?: () => void;

	/**
	 * Disables the OK button while an async `onOk` runs.
	 * @default false
	 */
	confirmLoading?: boolean;

	/**
	 * Shows a header close button.
	 * @default true
	 */
	closable?: boolean;

	/**
	 * Close when clicking the backdrop.
	 * @default true
	 */
	maskClosable?: boolean;

	/**
	 * Unmount body content when closed.
	 * @default false
	 */
	destroyOnClose?: boolean;

	/**
	 * Center the dialog vertically.
	 * @default true
	 */
	centered?: boolean;

	/** Fired after the exit animation when the native `closed` event runs. */
	afterClose?: () => void;

	/** Additional classes merged onto the dialog panel. */
	class?: string;

	/** Modal body content. */
	children?: Snippet;
}

/** Maps size prop to cyber-modal BEM modifier class. */
export const sizeClassMap: Record<ModalSize, string> = {
	sm: 'cyber-modal--sm',
	default: '',
	lg: 'cyber-modal--lg',
	xl: 'cyber-modal--xl',
	fullscreen: 'cyber-modal--fullscreen'
};

/** Resolves size with fallback to `'default'`. */
export function resolveModalSize(size: ModalSize | undefined): ModalSize {
	return size ?? 'default';
}

/** Formats `width` prop to a CSS length. */
export function formatModalWidth(width: string | number): string {
	return typeof width === 'number' ? `${width}px` : width;
}

/** Builds dialog root class list from size and consumer class. */
export function computeModalClasses(size: ModalSize | undefined, className: string = ''): string {
	const resolved = resolveModalSize(size);
	const sizeClass = sizeClassMap[resolved];
	return ['cyber-modal', sizeClass, className].filter(Boolean).join(' ');
}
