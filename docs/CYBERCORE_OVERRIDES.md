# Cybercore CSS overrides — agent guide

How consumer apps customize [cybercore-css](https://github.com/sebyx07/cybercore-css) without forking `cyber-svelte`.

## 1. Stylesheet contract

Import cybercore **once** at the app root:

```svelte
<script>
	import { CyberTheme } from 'cyber-svelte';
</script>

<CyberTheme>
	<App />
</CyberTheme>
```

Or manually: `import 'cybercore-css/dist/cybercore.css';`

Never import the stylesheet inside individual components.

## 2. Token overrides (`CyberTheme vars`)

Shift the global palette without touching component code:

```svelte
<CyberTheme vars={{ '--cyber-cyan-500': '#00ff9f', '--cyber-void-500': '#0a0a12' }}>
	<App />
</CyberTheme>
```

Tokens live in `node_modules/cybercore-css/src/scss/` (`_tokens.scss`, component partials). Prefer overriding CSS variables over hard-coded colors in app SCSS.

## 3. App-level SCSS (glassmorphism and layout)

Use app/global SCSS for cross-cutting patterns that are **not** part of cybercore primitives.

Reference: the **zero** app's `.glass-card` pattern:

```scss
.glass-card {
	background: rgba(255, 255, 255, 0.11);
	backdrop-filter: blur(17px);
	border-radius: 20px;
	border: 1px solid rgba(255, 255, 255, 0.3);
	box-shadow:
		0 8px 32px rgba(0, 0, 0, 0.1),
		inset 0 1px 0 rgba(255, 255, 255, 0.5);
	position: relative;
	overflow: hidden;
}
```

Extend cybercore surfaces the same way:

```scss
.cyber-modal__content,
.cyber-card--holo {
	@extend .glass-card;
	background: rgba(20, 20, 25, 0.7);
}
```

Add a `[data-theme='light']` branch when the app supports light mode.

## 4. Component-level augmentation (cyber-svelte)

Inside `cyber-svelte` components, use `<style lang="scss">` only to **augment** `.cyber-*` classes:

- Target `data-*` attributes set by the component (`data-variant`, `data-filled`, `data-disabled`, …)
- Use modern CSS: `color-mix()`, `oklch()`, `filter: saturate()`
- Do **not** re-implement cybercore primitives (borders, base padding, variant colors)

Example — Tag glow-only hover (variant accent, not `currentColor`):

```scss
.cyber-badge[data-variant='primary'] {
	--tag-accent: var(--cyber-cyan-500);
}

.cyber-badge:not([data-disabled='true']):hover {
	box-shadow:
		0 0 0 1px color-mix(in srgb, var(--tag-accent) 35%, transparent),
		0 0 8px 2px color-mix(in srgb, var(--tag-accent) 55%, transparent),
		0 0 18px 6px color-mix(in srgb, var(--tag-accent) 30%, transparent);
}
```

Example — disable button slide-fill (cybercore buttons use `::before` sweep):

```scss
.cyber-btn--no-sweep::before {
	display: none;
}
```

## 5. Where to override what

| Need                               | Where                       | Example                      |
| ---------------------------------- | --------------------------- | ---------------------------- |
| Global neon palette                | `CyberTheme vars`           | `--cyber-cyan-500`           |
| Default component props            | `CyberTheme defaults`       | `{ tag: { filled: true } }`  |
| App-wide glass / layout            | App `app.scss`              | `.glass-card`                |
| One-off instance                   | Component `class` prop      | `<Tag class="my-tag" />`     |
| Library behavior (hover, disabled) | cyber-svelte component SCSS | `data-disabled` rules on Tag |

## 6. CyberTheme defaults context

Pass default prop values for the whole tree:

```svelte
<CyberTheme defaults={{ button: { variant: 'secondary' }, tag: { filled: true } }}>
	<App />
</CyberTheme>
```

Components read via `getContext('cyber:defaults')` in their `*-core.ts` helper.

## 7. Checklist for agents

1. Read cyber-svelte / cybercore docs before inventing new classes.
2. Prefer existing `.cyber-*` modifiers from cybercore-css.
3. Put glassmorphism and app personality in **consumer** SCSS, not the library.
4. Put interaction polish (glow hover, disabled desaturation) in **library** component SCSS via `data-*` selectors.
5. Verify in Storybook after any override that touches a component.
