# cyber-svelte

A modern Svelte 5 UI component library with first-class Storybook support for component development and documentation.

## Features

- **Svelte 5** (Runes, snippets, full TypeScript)
- Clean SCSS styling with support for variants, sizes, and theming
- **Storybook 10** with Svelte CSF for interactive component previews (`pnpm storybook`)
- Component + interaction testing via Vitest + Playwright
- Built with `@sveltejs/package` for clean library distribution
- ESLint + Prettier configured

## Getting Started

```bash
pnpm install
```

### Component Development (Recommended)

Use **Storybook** for rapid iteration on your UI components:

```bash
pnpm storybook
```

Open http://localhost:6006 — every component story lives in `src/stories/`. Stories can import directly from `$lib`.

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
├── components/          # Your UI components go here
│   └── button/
│       ├── Button.svelte
│       └── index.ts
├── utils/
│   └── cn.ts            # Simple class merging helper (clsx)
└── index.ts             # Public exports

src/stories/             # Storybook stories (use these for previews)
```

### Adding a New Component

1. Create `src/lib/components/my-component/MyComponent.svelte`
2. Export it from `src/lib/components/my-component/index.ts`
3. Re-export from `src/lib/components/index.ts`
4. Add a `.stories.svelte` file in `src/stories/` (or co-located)
5. Document usage and variants in Storybook

## Usage in Consumer Apps

```svelte
<script>
	import { Button } from 'cyber-svelte';
</script>

<Button variant="outline" size="lg" onclick={() => alert('Clicked!')}>Click me</Button>
```

> **Note**: Components are styled with SCSS. Each component includes its own encapsulated styles. You can easily override styles or import the component's SCSS for deeper customization.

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
