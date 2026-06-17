# AGENTS.md — cyber-svelte

**Grok (and compatible agents):** These rules are automatically discovered and injected into your system prompt for every session whose working directory is inside this repository tree. Follow them strictly. They codify hard-won architectural decisions.

> This file is the primary Grok-native persistent documentation mechanism (see `~/.grok/docs/user-guide/12-project-rules.md`).

---

## Project Overview

`cyber-svelte` is a **publishable Svelte 5 component library** that delivers cyberpunk / neon-noir UI primitives. The visual foundation is the pure-CSS `cybercore-css` design system (glitch, neon glows, asymmetric cut corners, data-stream effects, dark-first tokens).

Current scope: button family (`Button`, `IconButton`, `LinkButton`), `Tag`, `Card`, `SegmentedGauge`, `Modal` (overlays), form primitives (`Input`, `Label`, `Select`), navigation (`Link`, `Tabs`), `Typography`, `Snackbar` + notification store (feedback), plus supporting infrastructure (Storybook, tests, library packaging).

Human docs: [README.md](./README.md)  
Zero atoms port spec: [docs/ZERO_ATOMS_SPEC.md](./docs/ZERO_ATOMS_SPEC.md) (usage from zero app, agent notes, progress checklist)  
Consumer override guide: [docs/CYBERCORE_OVERRIDES.md](./docs/CYBERCORE_OVERRIDES.md) (glassmorphism, tokens, when to override where)  
Ant Design API inspiration (prop naming, not visuals): [docs/ANT_DESIGN_API.md](./docs/ANT_DESIGN_API.md)  
Other LLM docs: [llms.txt](./llms.txt) (excellent for Context7)

---

## Tech Stack (Canonical — Do Not Deviate)

- **Svelte 5** (runes mode **enforced** — see `svelte.config.js:7`)
- **TypeScript** (strict, bundler module resolution, extensionless internal imports, full typing on everything)
- **pnpm 10.33.4** (hard `packageManager` field + global rule in `~/.grok/memory/MEMORY.md`)
- **cybercore-css ^0.3.0** (runtime dependency — the source of all `.cyber-btn*` classes and design tokens)
- **SCSS only** for component-level styles (`<style lang="scss">`)
- **Storybook 10** + `@storybook/addon-svelte-csf` (stories are `.stories.svelte` files)
- **Vitest 4 + Playwright** (browser mode for both unit tests and Storybook interaction tests)
- **ESLint (flat) + Prettier** (Svelte + TypeScript + Storybook aware)
- **Library packaging**: `@sveltejs/package` + `publint` → `dist/` (ESM only)

**Never** introduce:

- Tailwind / PostCSS / `@tailwindcss/vite`
- npm/yarn or `package-lock.json`
- Class components or legacy Svelte 4 syntax
- Raw `<style>` (must be `lang="scss"` when present)

---

## TypeScript Rules ("Add TS" — Follow Exactly)

- **Every** `.svelte` file that contains logic uses `<script lang="ts">`.
- Define component props (and all supporting types) in the companion `ComponentName.ts` file (never inside the `.svelte` file itself).
  ```ts
  export interface ButtonProps extends Omit<
  	HTMLButtonAttributes,
  	'class' | 'children' | 'disabled'
  > {
  	variant?: 'primary' | 'danger' | 'success' | 'warning' | 'secondary';
  	// ...
  }
  ```
- Consume with runes:
  ```ts
  let { variant = 'primary', class: className = '', children, ...rest }: ButtonProps = $props();
  ```
- Re-export the Props type (and everything else public) from the component folder's `index.ts`, then bubble up through the group and library root `index.ts` files.
- `pnpm check` (svelte-check + the project's tsconfig) **must** pass before you consider work done.
- Prefer `Record<string, string>` for small maps over `any`.
- Passthrough `...rest` is acceptable; avoid `any` elsewhere.
- Ambient types live in `src/app.d.ts` (standard SvelteKit).

The project is intentionally strict. TypeScript is not optional.

---

## Import Ordering (Enforced in Components)

Inside every `.svelte` component's `<script lang="ts">` block, imports **must** be grouped in this exact order:

1. **`import type`** — All type-only imports first (including from other `.ts` type files and Svelte types).
2. **Named imports** — Regular named imports (e.g. from `'svelte'`, from local utilities).
3. **Default imports** — Any `import Foo from '...'`.
4. **Side-effect / non-code imports** — CSS, SCSS, or any import without a code extension (last).

Example (correct order):

```ts
import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';
import type { ButtonProps, CyberDefaults } from './Button';

import { getContext } from 'svelte';
import { cn } from '$utils/cn';

// Side-effect imports last (if any)
import './some-styles.scss';
```

**Why**: Predictability, better diffing, and consistency across the entire component library.

---

## Component Folder Structure (New Standard)

Each individual component lives in its own folder. **All related artifacts live together**:

- Source (`.svelte`)
- Types (`.ts` — only types + TSDoc)
- Tests (e.g. `Button.svelte.test.ts` colocated — matches Vitest client include glob + browser mode + vitest-browser-svelte; `.test.svelte` also documented for future)
- Stories (`.stories.svelte` for Storybook)

```
src/components/buttons/
  Button/
    Button.svelte
    Button.ts               # Pure type definitions + TSDoc (never import types from the .svelte)
    Button.svelte.test.ts   # (Vitest + Playwright browser mode using vitest-browser-svelte render + globals)
    Button.stories.svelte   # Colocated Storybook story using defineMeta + sibling import
  IconButton/
    IconButton.svelte
    IconButton.ts
    IconButton.svelte.test.ts
    IconButton.stories.svelte
  LinkButton/
    ...
  button-core.ts            # Internal-only shared logic (defaults, maps, computeButtonClasses, etc). NEVER export from buttons/index.ts or higher.
```

**The `index.ts` is the module/group barrel** (not per leaf component).

**The `index.ts` is the module/group barrel** (not per leaf component).

- `src/components/buttons/index.ts` = the **Button module** barrel.
  - It exports **all** button-family components and their types (`Button`, `IconButton`, `LinkButton` + `ButtonProps`, etc.).
- Future modules will follow the same pattern:
  - `layout/index.ts` exports `Header`, `Grid`, `Drawer`, `Sidebar`, + their Props types, etc.
  - `forms/index.ts`, `navigation/index.ts`, etc.

This gives consumers clean imports like:

```ts
import { Button, ButtonProps, IconButton } from 'cyber-svelte/buttons';
import { Header, Grid } from 'cyber-svelte/layout';
```

**The companion `.ts` type file is mandatory for new components.**

### Purpose of `Button.ts`

- Contains **only** TypeScript type definitions, interfaces, and TSDoc.
- Acts as the single source of truth for the component's public TypeScript API.
- Eliminates ugly inline type imports from `.svelte` files such as:
  ```ts
  // BAD — do not do this
  import('$types').CyberDefaults;
  ```
- Other components and the main `Button.svelte` itself import types from the sibling `.ts` file:
  ```ts
  import type { CyberDefaults } from './Button';
  ```

### TSDoc in Type Files

- Use rich `/** TSDoc */` comments liberally in the `.ts` files.
- **Type fidelity is mandatory**: If a prop is typed as `number` in the interface, document it as `number` (not `string | number`, not "a numeric value", etc.). The documentation must exactly match the TypeScript types so that Context7, IDEs, and human developers see consistent information.
- These TSDoc comments are the primary source for Context7-powered documentation retrieval.

Example skeleton for `Button.ts`:

```ts
import type { Snippet } from 'svelte';
import type { HTMLButtonAttributes } from 'svelte/elements';

/** Supported visual variants for cyberpunk buttons. */
export type ButtonVariant = 'primary' | 'danger' | 'success' | 'warning' | 'secondary';

/** Size scale used across the button family. */
export type ButtonSize = 'small' | 'default' | 'large';

export interface ButtonProps extends Omit<HTMLButtonAttributes, 'class' | 'children' | 'disabled'> {
	/** Visual style of the button. Defaults to 'primary'. */
	variant?: ButtonVariant;

	/** Size variant. Defaults to 'default'. */
	size?: ButtonSize;

	/** When true, renders a ghost/outline style. */
	outline?: boolean;

	// ... more props with excellent TSDoc
}

/** Internal defaults shape provided by CyberTheme context. */
export interface CyberDefaults {
	button?: {
		variant?: ButtonVariant;
		size?: ButtonSize;
		outline?: boolean;
		dashed?: boolean;
	};
}
```

---

## Styling & cybercore-css Contract (Non-Negotiable)

1. **The stylesheet is imported exactly once** (critical for tree-shaking).
   - Do **NOT** put `import 'cybercore-css/dist/cybercore.css';` inside individual components.
   - The single source of truth is `<CyberTheme>` (see `src/CyberTheme.svelte`).
   - Consumers should render `<CyberTheme>` once near the root of their app, **or** import the stylesheet manually in their root layout.

2. **Use the framework classes first**:
   - `cyber-btn`, `cyber-btn--magenta`, `cyber-btn--ghost`, `cyber-btn--sm`, `cyber-btn--lg`, etc.
   - See `node_modules/cybercore-css/src/scss/components/_buttons.scss` for the exact modifiers.

3. **Variant / state logic via data attributes + SCSS** (the established pattern):

   ```svelte
   <button class={buttonClasses} data-variant={resolvedVariant} data-size={...} ...>
   ```

   ```scss
   .cyber-btn[data-variant='secondary'] {
   	--btn-color: var(--cyber-chrome-400);
   }
   .cyber-btn--dashed {
   	border-style: dashed;
   }
   ```

4. **Custom SCSS is only for augmentation**, never for re-implementing cybercore primitives.
5. Consumer `class` prop is **always** merged with `cn(...)` (see below).

**Reference implementation** (copy this pattern for new components):

- `src/components/buttons/Button/` (folder with `Button.svelte` + `Button.ts` + `Button.stories.svelte`)
- `src/components/buttons/IconButton/`
- `src/components/buttons/LinkButton/`
- Module barrel at `src/components/buttons/index.ts` (exports the entire button family)

**Theme / Defaults customization**: Use the `<CyberTheme>` component. It supports:

- `vars` — CSS custom property overrides (injected globally)
- `defaults` — default prop values via Svelte context (e.g. `{ button: { variant: 'secondary' } }`)

All button components read from this context automatically.

**Storybook rendering for context-dependent components**: Stories (`.stories.svelte`) for components that use `getContext` (such as Button / IconButton / LinkButton via `getButtonDefaults()`) are wrapped via a global decorator in `.storybook/preview.ts`. The decorator supplies `<CyberTheme>` (which provides both the cybercore-css import and the defaults context) around every story. This is the supported pattern; do not manually wrap stories in `<CyberTheme>` or import the CSS inside stories. The top-level CSS import in `preview.ts` is also retained for robustness.

---

## Storybook Stories (Svelte 5 + addon-svelte-csf v5)

Stories are colocated `ComponentName.stories.svelte` files using `defineMeta` from `@storybook/addon-svelte-csf`. Import the component from the sibling `.svelte` file (never the barrel).

### Infrastructure

- Global `<CyberTheme>` decorator in `.storybook/preview.ts` — do **not** wrap stories manually or import CSS per-story.
- Run locally: `pnpm storybook`

### Choose the right story pattern

| Pattern                       | When to use                                                          | Reference                          |
| ----------------------------- | -------------------------------------------------------------------- | ---------------------------------- |
| **Plain args**                | Component has no `children?: Snippet` prop                           | `SegmentedGauge.stories.svelte`    |
| **Default `render` template** | Component uses `{@render children?.()}`; need Controls-friendly args | `Button.stories.svelte`            |
| **Slot content**              | Snippet children with static text per story                          | `<Story args={{...}}>text</Story>` |
| **`asChild`**                 | Static composition with nested markup; args/Controls not needed      | `Card.stories.svelte` (last story) |

### Props-only components (plain args)

```svelte
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import SegmentedGauge from './SegmentedGauge.svelte';

	const { Story } = defineMeta({
		title: 'Gauges/SegmentedGauge',
		component: SegmentedGauge,
		tags: ['autodocs']
	});
</script>

<Story name="Default" args={{ value: 0, label: 'BETA ENERGY' }} />
```

### Snippet-children components (default `render` template)

Svelte 5 `children` is a **Snippet** (function), not a string. Use a shared `render` template and a story-only `label` arg (not `children` in args):

```svelte
<script module>
	import { defineMeta } from '@storybook/addon-svelte-csf';
	import Button from './Button.svelte';

	const { Story } = defineMeta({
		title: 'Buttons/Button',
		component: Button,
		tags: ['autodocs'],
		render: template
	});
</script>

{#snippet template(args)}
	{@const { label, ...props } = args}
	<Button {...props}>{label}</Button>
{/snippet}

<Story name="Primary" args={{ label: 'EXECUTE' }} />
<Story name="Danger" args={{ variant: 'danger', label: 'TERMINATE' }} />
```

Copy this pattern for `IconButton`, `LinkButton`, `Card`, and any future component with `children?: Snippet`.

### Alternative: slot content for static text

```svelte
<Story name="Primary" args={{ href: '#' }}>ACCESS NODE</Story>
```

Slot content becomes the real snippet; other props stay in `args`.

### Complex static markup (`asChild`)

```svelte
<Story name="Custom Class + Nested Content" asChild>
	<Card class="custom-demo-card">
		<div>SYSTEM STATUS</div>
	</Card>
</Story>
```

`asChild` ignores `args` — use only when Controls are not needed.

### Anti-pattern (never do this)

```svelte
<!-- BAD: causes "snippet is not a function" and blank/unstyled canvas -->
<Story name="Primary" args={{ children: 'EXECUTE' }} />
```

`@storybook/addon-svelte-csf` v5 does **not** convert string `children` in `args` to Snippets.

---

## The `cn` Utility

```ts
// src/utils/cn.ts
import { clsx, type ClassValue } from 'clsx';
export function cn(...inputs: ClassValue[]) {
	return clsx(inputs);
}
```

Use it for every class string that combines framework classes + conditional modifiers + consumer overrides. (It used to contain `twMerge`; it is now pure clsx after the SCSS migration.)

Re-exported from the library root for consumers.

---

## Component Development Guidelines

**Location rule**: All UI primitives live under `src/components/<group>/<ComponentName>/` using the per-component folder structure defined above (current group = `buttons`). Stories, tests, types, and source must all live together in that folder.

**Canonical addition steps** (identical to README):

1. Create the component folder following the standard layout:
   - `Button/Button.svelte`
   - `Button/Button.ts` (types + rich TSDoc)
   - `Button/Button.svelte.test.ts` (when tests are added; follows harness include + colocated pattern)
   - `Button/Button.stories.svelte` (colocated Storybook CSF story)
2. Export the component from `buttons/index.ts` (the module barrel).
3. Export the Props type from the component's `Button.ts`, then re-export it from the module barrel `buttons/index.ts`.
4. Re-export the whole module from the library root `src/components/index.ts` (usually via `export * from './buttons/index'`).
5. Inside the colocated `.stories.svelte`, import the component directly from the sibling `.svelte` file (e.g. `import Button from './Button.svelte'`) and use `defineMeta` from `@storybook/addon-svelte-csf`. Follow the correct story pattern from **Storybook Stories (Svelte 5)** above (plain args vs `render` template + `label` vs `asChild`).
6. Update Storybook docs / README if the surface area changes.

**Required traits of every new component**:

- Follows the per-component folder structure with **everything colocated**: `ComponentName.svelte`, `ComponentName.ts`, `ComponentName.svelte.test.ts` (or .test.svelte when preferred; when present), `ComponentName.stories.svelte`. Internal shared modules (e.g. `button-core.ts`) may live at the group folder level but are never exported from the public barrel.
- `ComponentName.ts` contains the exported Props interface + all supporting types with rich, type-accurate TSDoc.
- The `.svelte` file imports its own types from the sibling `ComponentName.ts` (never does `import('.../Foo.svelte').SomeType`).
- The colocated `.stories.svelte` imports the component from its sibling `.svelte` (not via the barrel) for tight co-location.
- The module barrel (`buttons/index.ts`, `layout/index.ts`, etc.) is the place that aggregates and re-exports all components + types for that module.
- Side-effect import of cybercore CSS happens only inside `<CyberTheme>`.
- `data-*` attributes for anything that needs SCSS targeting.
- `<style lang="scss">` only when truly needed.
- Matching Storybook story exercising variants, sizes, states, disabled, etc.

---

## Commands — Always Use pnpm

```bash
pnpm install
pnpm storybook          # primary development surface
pnpm dev                # SvelteKit showcase site
pnpm check              # type + svelte-check (run before commits)
pnpm lint               # prettier --check + eslint
pnpm format             # prettier --write
pnpm test               # Vitest (browser mode)
pnpm test:coverage      # Vitest with LCOV → coverage/lcov.info (for SonarQube)
pnpm prepack            # library build + publint (what consumers get)
pnpm build              # full site + library
pnpm build-storybook
pnpm quality            # pre-merge gate: check → lint → build → test:coverage → sonar
pnpm sonar              # SonarQube scan (local instance, see below)
```

**Never** use `npm run ...` or `npx ...` inside this repo (except where a tool explicitly demands it, which is rare).

### SonarQube (local instance)

- **Project key**: `cyber-svelte` (see `sonar-project.properties`, `.sonarlint/connectedMode.json`)
- **Dashboard**: http://localhost:9000/dashboard?id=cyber-svelte
- **Run scan**: `pnpm sonar` (local SonarQube on `:9000`, podman scanner; `.env` supplies `SONAR_TOKEN` via `--env-file`)
- **Pre-merge gate**: `pnpm quality` or the `code-quality` skill in `.cursor/skills/code-quality/` (check → lint → build → coverage → sonar → MCP triage → Bugbot)
- **Query via MCP**: `search_my_sonarqube_projects`, `get_component_measures`, `get_project_quality_gate_status`, `search_sonar_issues_in_projects` (all use `projectKey: "cyber-svelte"`)
- Sources analyzed: `src/components`, `src/utils`, `src/index.ts`, `src/types.ts`, `src/CyberTheme.svelte` (stories, tests, configs excluded)

**Known minor inconsistency** (as of plan creation): `package.json` still contains two internal `"npm run"` strings in the `build` and `test` scripts. Prefer fixing them to `pnpm` when you touch the file.

---

## Publishing (Verdaccio)

Full runbook: [docs/PUBLISH.md](./docs/PUBLISH.md)

Summary for agents:

1. **Check registry** — `pnpm view cyber-svelte version --registry http://localhost:4873/` and compare with `package.json` `"version"`.
2. **Bump semver** — patch (fixes/docs), minor (new backward-compatible features), or major (breaking changes). Version must be strictly greater than registry.
3. **Quality gate** — `pnpm check && pnpm lint && pnpm test`
4. **Build & publish** — `pnpm prepack` → optional `pnpm pack` → `pnpm publish --registry http://localhost:4873/ --no-git-checks`
5. **Cleanup** — `rm -rf dist/ && rm -f cyber-svelte-*.tgz`

Never commit `dist/` or `.tgz` artifacts. Use **pnpm publish** only.

**`package.json` exports** — every public entry must include `types`, `import`, `svelte`, and `default` (with `default` last for publint). Example:

```json
"./overlays": {
  "types": "./dist/components/overlays/index.d.ts",
  "import": "./dist/components/overlays/index.js",
  "svelte": "./dist/components/overlays/index.js",
  "default": "./dist/components/overlays/index.js"
}
```

Without `import`, TypeScript consumers cannot resolve subpaths like `cyber-svelte/overlays`.

## Prettier & Lint Rules (Enforced)

From `.prettierrc`:

- `useTabs: true`
- `singleQuote: true`
- `trailingComma: "none"`
- `printWidth: 100`
- Svelte parser for `*.svelte`

ESLint is flat config (`eslint.config.js`) with `typescript-eslint`, `eslint-plugin-svelte`, Storybook plugin, and Prettier integration.

Run `pnpm lint` and `pnpm format` before finishing any work.

---

## Common Pitfalls (Agents Have Failed Here Before)

- Suggesting Tailwind classes or the old `tailwind-merge` pattern.
- Creating new components without the `export interface XxxProps` + `$props()` typing.
- Forgetting to render `<CyberTheme>` once (or manually importing the cybercore stylesheet) at the app root.
- Writing raw CSS or using `<style>` without `lang="scss"`.
- Using `npm` commands or assuming npm/yarn.
- Ignoring data attributes and trying to do everything in JS class strings.
- Placing new components directly under `components/` instead of a semantic group folder.
- Breaking the library export surface (always update the module barrel `xxx/index.ts`).
- Importing types directly from `.svelte` files instead of the companion `ComponentName.ts`.
- Violating the strict 4-group import ordering inside component `<script>` blocks.
- Writing TSDoc that does not exactly match the TypeScript types (especially important for Context7 accuracy).
- Putting an `index.ts` inside individual component folders instead of using the module-level barrel (`buttons/index.ts`, `layout/index.ts`, etc.).
- Leaving Storybook stories in the old central `src/stories/` folder instead of colocating them as `ComponentName.stories.svelte` inside the component folder (types + source + test + stories together).
- Passing `children` as a plain string in Storybook `args` (e.g. `args={{ children: 'EXECUTE' }}`) — Svelte 5 expects a Snippet; causes `snippet is not a function` and blank canvas. Use `render` template + `label` arg, slot content, or `asChild` instead.
- Committing or leaving `cyber-svelte-*.tgz` pack files, or forgetting to delete `dist/` and `.tgz` after publish.

When in doubt, open an existing component folder (e.g. `buttons/Button/`) + the module barrel (`buttons/index.ts`) and copy the structure.

---

## References & Further Reading

- [README.md](./README.md) — human onboarding + usage examples
- [llms.txt](./llms.txt) — optimized for Context7 and other LLMs
- [docs/PUBLISH.md](./docs/PUBLISH.md) — Verdaccio publish runbook (version check, semver bump, build, cleanup)
- cybercore-css docs & demo: https://sebyx07.github.io/cybercore-css/
- Global pnpm rule: `~/.grok/memory/MEMORY.md`
- Svelte 5 runes + snippets docs
- Storybook Svelte CSF addon docs

---

**Last updated**: 2026 (added **Storybook Stories (Svelte 5)** section — addon-svelte-csf v5 patterns: plain args, `render` template + `label`, slot content, `asChild`; anti-pattern for string `children` in args; added **Publishing (Verdaccio)** summary + [docs/PUBLISH.md](./docs/PUBLISH.md) runbook; prior: `button-core.ts`, colocated tests, global `<CyberTheme>` decorator in `.storybook/preview.ts`)

Keep this file concise, accurate, and up-to-date as the project evolves. It is the single source of truth for how Grok should behave inside this codebase.
