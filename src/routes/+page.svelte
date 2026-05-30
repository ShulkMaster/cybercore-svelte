<script lang="ts">
	import { Button, IconButton, LinkButton } from '$lib/components/buttons/index.js';
</script>

<main
	style="max-width: 720px; margin: 4rem auto; padding: 0 1.5rem; font-family: system-ui, sans-serif; color: #e4e4e7;"
>
	<h1 style="font-size: 2.25rem; font-weight: 700; margin: 0 0 0.5rem; color: #f0f1f5;">
		cyber-svelte
	</h1>
	<p style="font-size: 1.125rem; color: #a1a1aa; margin: 0 0 2rem;">
		Svelte 5 cyberpunk UI components powered by cybercore-css
	</p>

	<div style="display: flex; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 2rem;">
		<a href="http://localhost:6006" target="_blank" rel="noreferrer" style="text-decoration: none;">
			<Button>Open Storybook</Button>
		</a>
		<Button
			variant="danger"
			dashed
			onclick={() => window.open('https://sebyx07.github.io/cybercore-css', '_blank')}
		>
			View Cybercore
		</Button>
		<IconButton variant="success" aria-label="Success" onclick={() => alert('Confirmed')}
			>✓</IconButton
		>
	</div>

	<div style="margin-bottom: 2rem;">
		<LinkButton href="#demo" variant="warning" outline>Warning Link Button</LinkButton>
	</div>

	<div style="margin-top: 3rem; font-size: 0.875rem; color: #71717a; line-height: 1.6;">
		<p>
			<strong>Tip:</strong> Run
			<code style="background: #27272a; padding: 2px 6px; border-radius: 4px; color: #f4f4f5;"
				>pnpm storybook</code
			>
			to preview all button variants, sizes, outline/dashed states, and disabled states.
		</p>
		<p style="margin-top: 0.5rem;">
			Components live in
			<code style="background: #27272a; padding: 2px 6px; border-radius: 4px; color: #f4f4f5;"
				>src/lib/components/buttons/</code
			>.
		</p>
	</div>
</main>
