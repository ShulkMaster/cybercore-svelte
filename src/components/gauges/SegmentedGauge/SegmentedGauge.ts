import type { HTMLAttributes } from 'svelte/elements';

/**
 * Props for the `<SegmentedGauge>` component.
 *
 * Renders a compact HUD-style progress / energy gauge using a CSS grid texture
 * (repeating linear gradients) over a filling bar. Inspired by sci-fi / cyberpunk
 * interfaces and Stellar Blade Beta Energy style meters.
 *
 * Control the visual density with `columns` (horizontal resolution) and `rows`
 * (height). The filled portion is driven by `value` / `max` and colored via the
 * `color` prop (direct CSS color value).
 *
 * Designed for compact HUD readouts, ammo counters, charge meters, collection progress, etc.
 */
export interface SegmentedGaugeProps extends Omit<
	HTMLAttributes<HTMLDivElement>,
	'class' | 'children'
> {
	/**
	 * Current value of the gauge (clamped between 0 and `max`).
	 * Determines the width of the filled portion.
	 */
	value: number;

	/**
	 * Maximum value represented by the gauge.
	 * @default 100
	 */
	max?: number;

	/**
	 * Optional label displayed above the gauge (e.g. "BETA ENERGY" or "CAN RECOVERY").
	 */
	label?: string;

	/**
	 * When true, renders the numeric "current / max" value below the gauge.
	 * @default false
	 */
	showValue?: boolean;

	/**
	 * Direct CSS color value for the filled grid (e.g. '#00f0ff', '#ff00aa', 'var(--st-success)').
	 * @default '#7df9ff'
	 */
	color?: string;

	/**
	 * Number of horizontal cells in the underlying CSS grid.
	 * Higher values = finer "dotted" resolution / wider gauge.
	 * @default 32
	 */
	columns?: number;

	/**
	 * Number of vertical cells in the underlying CSS grid (controls visual height).
	 * @default 4
	 */
	rows?: number;

	/**
	 * Additional CSS classes merged with the root `stellar-gauge` class.
	 */
	class?: string;
}
