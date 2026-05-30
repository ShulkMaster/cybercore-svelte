<script lang="ts">
	import './layout.css';
	import { CyberTheme } from '$lib/index.js';

	const { children } = $props();
</script>

<CyberTheme>
	{@render children()}
</CyberTheme>
