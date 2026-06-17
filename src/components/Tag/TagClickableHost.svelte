<script lang="ts">
	import Tag from './Tag.svelte';

	let clickCount = $state(0);
	let pressed = $state(false);

	function handleClick(): void {
		clickCount += 1;
		pressed = !pressed;
	}
</script>

<Tag onClick={handleClick} aria-pressed={pressed}>TOGGLE ME</Tag>
<p>Click count: {clickCount}</p>
<p>Pressed: {pressed ? 'yes' : 'no'}</p>
