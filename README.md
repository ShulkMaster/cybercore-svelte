# cyber-svelte

Svelte 5 cyberpunk UI component library built on [cybercore-css](https://github.com/sebyx07/cybercore-css).

A collection of futuristic, neon-styled primitives (buttons, etc.) with the signature cybercore aesthetic: glowing borders, asymmetric cut corners, slide-fill hovers, and dark-first design tokens.

## Features

- **Svelte 5** (Runes, snippets, full TypeScript)
- **cybercore-css** foundation — pure CSS cyberpunk design system (neon, glitch-ready, accessible)
- Components: `Button`, `IconButton`, `LinkButton` with semantic variants + outline/dashed support
- **Storybook 10** with Svelte CSF for interactive component previews (`pnpm storybook`)
- Component + interaction testing via Vitest + Playwright
- Built with `@sveltejs/package` for clean library distribution
- ESLint + Prettier configured
- Context7 AI docs ready (`llms.txt`)

## Getting Started

```bash
pnpm install
```

### Component Development (Recommended)

Use **Storybook** for rapid iteration on your UI components:

```bash
pnpm storybook
```

Open http://localhost:6006 — component stories are colocated inside each component folder (e.g. `Button/Button.stories.svelte`) next to the source, types, and tests. Stories import the sibling component directly.

### Library Development

The `src/routes` folder serves as a lightweight documentation / showcase site:

```bash
pnpm dev
```

### Testing

```bash
pnpm test          # run all tests (unit + storybook interaction tests)
pnpm test:unit     # vitest only
```

### Building the Library

```bash
pnpm prepack   # or `pnpm build`
```

This produces the distributable package in `dist/` (entry: `src/lib/index.ts`).

## Project Structure

```
src/lib/
├── components/
│   └── buttons/                  # Button family (internal shared logic in button-core.ts — never public)
│       ├── Button/
│       │   ├── Button.svelte
│       │   ├── Button.ts
│       │   ├── Button.svelte.test.ts   # Vitest browser + vitest-browser-svelte (globals enabled)
│       │   └── Button.stories.svelte
│       ├── IconButton/
│       ├── LinkButton/
│       ├── index.ts                  # Public barrel (components + Props types only)
│       └── button-core.ts            # Private: defaults merging, variantClassMap, computeButtonClasses etc.
├── utils/
│   └── cn.ts              # Simple class merging helper (clsx)
└── index.ts               # Public exports

# Component folders contain colocated: *.svelte + *.ts + *.svelte.test.ts (or .test.svelte) + *.stories.svelte
# (central src/stories/ only holds shared docs like Configure.mdx + assets)
```

### Adding a New Component

1. Create `src/lib/components/buttons/MyNewButton.svelte` (or appropriate group folder)
2. Export it from the group `index.ts`
3. Re-export from `src/lib/components/index.ts`
4. Add a colocated `.stories.svelte` inside the component folder (e.g. `MyButton/MyButton.stories.svelte`)
5. (When adding tests) Add colocated `MyButton.svelte.test.ts` using vitest-browser-svelte + globals
6. Document usage and variants in Storybook

All button components follow the same API:

- `variant`: primary | danger | success | warning | secondary
- `size`: small | default | large
- `outline`, `dashed`, `disabled` props
- LinkButton derives visited colors from the `variant` via `data-variant` attribute selectors

## Usage in Consumer Apps

```svelte
<script>
	import { Button, IconButton, LinkButton, CyberTheme } from 'cyber-svelte';
</script>

<!-- Render CyberTheme once near the root of your app (recommended) -->
<CyberTheme>
	<Button variant="danger" size="large" dashed onclick={deleteNode}>TERMINATE</Button>

	<IconButton variant="success" aria-label="Confirm">✓</IconButton>

	<LinkButton href="/logs" variant="primary" outline>ACCESS LOGS</LinkButton>
</CyberTheme>
```

**Styling note**: You must include the `cybercore-css` stylesheet once in your application. The easiest ways are:

1. Render `<CyberTheme>` once at the root (it imports the styles for you).
2. Or manually import it: `import 'cybercore-css/dist/cybercore.css';`

The full cyberpunk aesthetic comes from cybercore-css CSS variables and `.cyber-btn` classes. You can customize the theme globally using the `vars` prop on `CyberTheme`.

For glassmorphism, app-level SCSS, and override patterns (what belongs in the library vs the consumer app), see [docs/CYBERCORE_OVERRIDES.md](./docs/CYBERCORE_OVERRIDES.md).

## Publishing

Update `name`, `version`, `description`, `repository`, `author` and `license` in `package.json`.

```bash
pnpm publish
```

## Scripts

| Command          | Description                         |
| ---------------- | ----------------------------------- |
| `pnpm dev`       | Start SvelteKit showcase dev server |
| `pnpm storybook` | Start Storybook component explorer  |
| `pnpm build`     | Build showcase + package            |
| `pnpm prepack`   | Build only the library (`dist/`)    |
| `pnpm check`     | Type + Svelte check                 |
| `pnpm lint`      | Lint + format check                 |
| `pnpm format`    | Format code                         |
| `pnpm test`      | Run tests                           |

---

Built with the official Svelte CLI (`sv create`) + Storybook.
