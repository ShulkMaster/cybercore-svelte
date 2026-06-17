<script lang="ts">
	import './layout.css';
	import { CyberTheme } from '../index';

	const { children } = $props();
</script>

<CyberTheme>
	{@render children()}
</CyberTheme>
