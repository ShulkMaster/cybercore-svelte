import { render } from 'vitest-browser-svelte';

import SegmentedGauge from './SegmentedGauge.svelte';

describe('SegmentedGauge', () => {
	it('renders with defaults and the stellar-gauge grid structure', async () => {
		const screen = await render(SegmentedGauge, { value: 0 });

		const gauge = screen.container.querySelector('.stellar-gauge') as HTMLDivElement;
		expect(gauge).toBeTruthy();
		expect(gauge.className).toContain('stellar-gauge');

		// Core structure from the new implementation
		const bar = screen.container.querySelector('.stellar-gauge__bar');
		expect(bar).toBeTruthy();

		const fill = screen.container.querySelector('.stellar-gauge__fill');
		expect(fill).toBeTruthy();

		// Default style variables are present
		expect(gauge.style.getPropertyValue('--columns')).toBe('32');
		expect(gauge.style.getPropertyValue('--rows')).toBe('4');
		expect(gauge.style.getPropertyValue('--gauge-color')).toBe('#7df9ff');
	});

	it('respects columns and rows props for grid sizing', async () => {
		const screen = await render(SegmentedGauge, {
			value: 0,
			columns: 48,
			rows: 5
		});

		const gauge = screen.container.querySelector('.stellar-gauge') as HTMLDivElement;
		expect(gauge.style.getPropertyValue('--columns')).toBe('48');
		expect(gauge.style.getPropertyValue('--rows')).toBe('5');
	});

	it('uses the color prop for the filled grid', async () => {
		const screen = await render(SegmentedGauge, {
			value: 50,
			color: '#ff00aa'
		});

		const gauge = screen.container.querySelector('.stellar-gauge') as HTMLDivElement;
		expect(gauge.style.getPropertyValue('--gauge-color')).toBe('#ff00aa');
	});

	it('shows label when provided', async () => {
		const screen = await render(SegmentedGauge, {
			value: 42,
			label: 'BETA ENERGY',
			showValue: false
		});

		await expect.element(screen.getByText('BETA ENERGY')).toBeVisible();
	});

	it('shows current/max value when showValue is true', async () => {
		const screen = await render(SegmentedGauge, {
			value: 68,
			max: 120,
			showValue: true,
			label: 'POWER'
		});

		await expect.element(screen.getByText('68/120')).toBeVisible();
	});

	it('merges custom class', async () => {
		const screen = await render(SegmentedGauge, {
			value: 10,
			class: 'hud-gauge mission-critical'
		});
		const gauge = screen.container.querySelector('.stellar-gauge') as HTMLDivElement;

		expect(gauge.className).toContain('hud-gauge');
		expect(gauge.className).toContain('mission-critical');
		expect(gauge.className).toContain('stellar-gauge');
	});

	it('supports passthrough attributes on root element', async () => {
		const screen = await render(SegmentedGauge, {
			value: 33,
			id: 'energy-gauge',
			role: 'progressbar',
			'aria-label': 'Beta Energy Level',
			'data-hud': 'beta'
		});
		const gauge = screen.container.querySelector('.stellar-gauge') as HTMLDivElement;

		expect(gauge.id).toBe('energy-gauge');
		expect(gauge.getAttribute('role')).toBe('progressbar');
		expect(gauge.getAttribute('aria-label')).toBe('Beta Energy Level');
		expect(gauge.getAttribute('data-hud')).toBe('beta');
	});

	it('updates fill percentage and value display on reactivity (rerender)', async () => {
		const screen = await render(SegmentedGauge, {
			value: 0,
			max: 100,
			showValue: true,
			columns: 40
		});

		await expect.element(screen.getByText('0/100')).toBeVisible();
		const fill1 = screen.container.querySelector('.stellar-gauge__fill') as HTMLDivElement;
		expect(fill1.style.width).toBe('0%');

		await screen.rerender({ value: 75, showValue: true });

		await expect.element(screen.getByText('75/100')).toBeVisible();
		const fill2 = screen.container.querySelector('.stellar-gauge__fill') as HTMLDivElement;
		// 75/100 with 40 columns → 30 filled columns → 75%
		expect(fill2.style.width).toBe('75%');
	});

	it('handles edge cases: value 0, value exceeds max, custom grid sizes', async () => {
		// value 0
		let screen = await render(SegmentedGauge, { value: 0, columns: 20, rows: 3 });
		let fill = screen.container.querySelector('.stellar-gauge__fill') as HTMLDivElement;
		expect(fill.style.width).toBe('0%');

		// value > max is clamped to 100%
		screen = await render(SegmentedGauge, {
			value: 999,
			max: 50,
			columns: 10
		});
		fill = screen.container.querySelector('.stellar-gauge__fill') as HTMLDivElement;
		expect(fill.style.width).toBe('100%');

		// 1x1 minimal grid still works
		screen = await render(SegmentedGauge, {
			value: 1,
			max: 1,
			columns: 1,
			rows: 1
		});
		fill = screen.container.querySelector('.stellar-gauge__fill') as HTMLDivElement;
		expect(fill.style.width).toBe('100%');
	});

	it('provides accessible progress semantics via attributes', async () => {
		const screen = await render(SegmentedGauge, {
			value: 40,
			max: 80,
			label: 'Shield',
			showValue: true
		});
		const gauge = screen.container.querySelector('.stellar-gauge') as HTMLDivElement;

		expect(gauge.getAttribute('role')).toBe('progressbar');
		expect(gauge.getAttribute('aria-valuemin')).toBe('0');
		expect(gauge.getAttribute('aria-valuemax')).toBe('80');
		expect(gauge.getAttribute('aria-valuenow')).toBe('40');
	});
});
