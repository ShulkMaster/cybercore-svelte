<script lang="ts">
	import Modal from './Modal.svelte';

	let open = $state(true);
</script>

<Modal bind:open title="CONFIRM ACTION">Execute protocol override?</Modal>
