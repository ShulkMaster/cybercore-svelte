<script lang="ts">
	import type { CyberDefaults, CyberThemeProps } from './types.js';
	import { setContext, onMount } from 'svelte';
	import 'cybercore-css/dist/cybercore.css';

	/**
	 * CyberTheme provides:
	 * - One-time import of the cybercore-css stylesheet (when this component is used)
	 * - Theming via CSS custom property overrides
	 * - Default prop values for components via Svelte context
	 *
	 * Usage (recommended):
	 *   <CyberTheme defaults={{ button: { variant: 'secondary' } }}>
	 *     <YourApp />
	 *   </CyberTheme>
	 */
	export type { CyberDefaults, CyberThemeProps };

	let { vars = {}, defaults = {}, children }: CyberThemeProps = $props();

	const CONTEXT_KEY = 'cyber:defaults';
	setContext(CONTEXT_KEY, defaults);

	// Apply CSS variable overrides on the client (avoids <svelte:head> placement issues)
	onMount(() => {
		if (vars && Object.keys(vars).length > 0) {
			const root = document.documentElement;
			for (const [name, value] of Object.entries(vars)) {
				root.style.setProperty(name, value);
			}
		}
	});
</script>

{@render children?.()}
