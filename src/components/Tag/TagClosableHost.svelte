<script lang="ts">
	import Tag from './Tag.svelte';

	let closeCount = $state(0);

	function handleClose() {
		closeCount += 1;
	}
</script>

<div>
	<Tag closable onClose={handleClose}>DISMISS ME</Tag>
	<p>Close count: {closeCount}</p>
</div>
