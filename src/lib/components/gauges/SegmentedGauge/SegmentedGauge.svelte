<script lang="ts">
	import type { SegmentedGaugeProps } from './SegmentedGauge.js';

	import { cn } from '$lib/utils/cn.js';

	let {
		value,
		max = 100,
		label,
		showValue = false,
		color = '#7df9ff',
		columns = 32,
		rows = 4,
		class: className = '',
		...rest
	}: SegmentedGaugeProps = $props();

	const resolvedMax = $derived(Math.max(1, max));

	const clampedValue = $derived(Math.max(0, Math.min(value, resolvedMax)));

	/* Stellar Blade style bars advance by cells, not pixels */
	const filledColumns = $derived(Math.round((clampedValue / resolvedMax) * columns));

	const fillPercent = $derived((filledColumns / columns) * 100);
</script>

<div
	class={cn('stellar-gauge', className)}
	role="progressbar"
	aria-valuemin={0}
	aria-valuemax={resolvedMax}
	aria-valuenow={clampedValue}
	style:--columns={columns}
	style:--rows={rows}
	style:--fill={fillPercent + '%'}
	style:--gauge-color={color}
	{...rest}
>
	{#if label}
		<div class="stellar-gauge__label">
			{label}
		</div>
	{/if}

	<div class="stellar-gauge__bar">
		<div class="stellar-gauge__fill"></div>
	</div>

	{#if showValue}
		<div class="stellar-gauge__value">
			{Math.floor(clampedValue)}/{resolvedMax}
		</div>
	{/if}
</div>

<style lang="scss">
	.stellar-gauge {
		--cell-size: 8px;
		--cell-gap: 2px;

		display: inline-flex;
		flex-direction: column;
		gap: 4px;

		font-family: var(--font-mono, monospace);
	}

	.stellar-gauge__label {
		font-size: 11px;
		letter-spacing: 0.15em;
		text-transform: uppercase;
		color: rgba(255, 255, 255, 0.85);
	}

	.stellar-gauge__value {
		font-size: 11px;
		color: rgba(255, 255, 255, 0.6);
		text-align: right;
	}

	.stellar-gauge__bar {
		position: relative;

		width: calc(var(--columns) * var(--cell-size) + (var(--columns) - 1) * var(--cell-gap));

		height: calc(var(--rows) * var(--cell-size) + (var(--rows) - 1) * var(--cell-gap));

		overflow: hidden;
	}

	/* Empty grid */
	.stellar-gauge__bar::before {
		content: '';
		position: absolute;
		inset: 0;

		background:
			repeating-linear-gradient(
				to right,
				rgba(120, 120, 120, 0.45) 0 var(--cell-size),
				transparent var(--cell-size) calc(var(--cell-size) + var(--cell-gap))
			),
			repeating-linear-gradient(
				to bottom,
				rgba(120, 120, 120, 0.45) 0 var(--cell-size),
				transparent var(--cell-size) calc(var(--cell-size) + var(--cell-gap))
			);

		opacity: 0.65;
	}

	/* Filled cells */
	.stellar-gauge__fill {
		position: absolute;
		inset: 0;

		width: var(--fill);

		/* Smaller dots + larger gaps so individual cells stay distinct even when glowing */
		background:
			repeating-linear-gradient(
				to right,
				var(--gauge-color) 0 calc(var(--cell-size) * 0.6),
				transparent calc(var(--cell-size) * 0.6) calc(var(--cell-size) + var(--cell-gap))
			),
			repeating-linear-gradient(
				to bottom,
				var(--gauge-color) 0 calc(var(--cell-size) * 0.6),
				transparent calc(var(--cell-size) * 0.6) calc(var(--cell-size) + var(--cell-gap))
			);

		/* Toned down glow so it doesn't turn into a solid neon blob */
		filter: drop-shadow(0 0 1px var(--gauge-color)) drop-shadow(0 0 4px var(--gauge-color));

		transition: width 150ms ease;
	}

	/* Small variant */
	.stellar-gauge--sm {
		--cell-size: 5px;
		--cell-gap: 1px;
	}

	/* Large variant */
	.stellar-gauge--lg {
		--cell-size: 10px;
		--cell-gap: 3px;
	}
</style>
