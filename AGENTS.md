# AGENTS.md — cyber-svelte

**Grok (and compatible agents):** These rules are automatically discovered and injected into your system prompt for every session whose working directory is inside this repository tree. Follow them strictly. They codify hard-won architectural decisions.

> This file is the primary Grok-native persistent documentation mechanism (see `~/.grok/docs/user-guide/12-project-rules.md`).

---

## Project Overview

`cyber-svelte` is a **publishable Svelte 5 component library** that delivers cyberpunk / neon-noir UI primitives. The visual foundation is the pure-CSS `cybercore-css` design system (glitch, neon glows, asymmetric cut corners, data-stream effects, dark-first tokens).

Current scope: high-quality button family (`Button`, `IconButton`, `LinkButton`) + supporting infrastructure (Storybook, tests, library packaging).

Human docs: [README.md](./README.md)  
Other LLM docs: [llms.txt](./llms.txt) (excellent for Context7)

---

## Tech Stack (Canonical — Do Not Deviate)

- **Svelte 5** (runes mode **enforced** — see `svelte.config.js:7`)
- **TypeScript** (strict, `NodeNext` modules, full typing on everything)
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
import { cn } from '$lib/utils/cn.js';

// Side-effect imports last (if any)
import './some-styles.scss';
```

**Why**: Predictability, better diffing, and consistency across the entire component library.

---

## Component Folder Structure (New Standard)

Each individual component lives in its own folder:

```
src/lib/components/buttons/
  Button/
    Button.svelte
    Button.test.svelte      # (when tests exist)
    Button.ts               # Pure type definitions + TSDoc for this component only
  IconButton/
    IconButton.svelte
    IconButton.ts
  LinkButton/
    ...
```

**The `index.ts` is the module/group barrel** (not per leaf component).

- `src/lib/components/buttons/index.ts` = the **Button module** barrel.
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
  import('$lib/CyberTheme.svelte').CyberDefaults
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

export interface ButtonProps extends Omit<
  HTMLButtonAttributes,
  'class' | 'children' | 'disabled'
> {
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
   - The single source of truth is `<CyberTheme>` (see `src/lib/CyberTheme.svelte`).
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

- `src/lib/components/buttons/Button/` (folder with `Button.svelte` + `Button.ts`)
- `src/lib/components/buttons/IconButton/`
- `src/lib/components/buttons/LinkButton/`
- Module barrel at `src/lib/components/buttons/index.ts` (exports the entire button family)

**Theme / Defaults customization**: Use the `<CyberTheme>` component. It supports:

- `vars` — CSS custom property overrides (injected globally)
- `defaults` — default prop values via Svelte context (e.g. `{ button: { variant: 'secondary' } }`)

All button components read from this context automatically.

---

## The `cn` Utility

```ts
// src/lib/utils/cn.ts
import { clsx, type ClassValue } from 'clsx';
export function cn(...inputs: ClassValue[]) {
	return clsx(inputs);
}
```

Use it for every class string that combines framework classes + conditional modifiers + consumer overrides. (It used to contain `twMerge`; it is now pure clsx after the SCSS migration.)

Re-exported from the library root for consumers.

---

## Component Development Guidelines

**Location rule**: All UI primitives live under `src/lib/components/<group>/<ComponentName>/` using the per-component folder structure defined above (current group = `buttons`).

**Canonical addition steps** (identical to README):

1. Create the component folder following the standard layout:
   - `Button/Button.svelte`
   - `Button/Button.ts` (types + rich TSDoc)
   - `Button/Button.test.svelte` (when tests are added)
2. Export the component from `buttons/index.ts` (the module barrel).
3. Export the Props type from the component's `Button.ts`, then re-export it from the module barrel `buttons/index.ts`.
4. Re-export the whole module from the library root `src/lib/components/index.ts` (usually via `export * from './buttons/index.js'`).
4. Add a matching `.stories.svelte` in `src/stories/` using `defineMeta` from `@storybook/addon-svelte-csf`.
5. Update Storybook docs / README if the surface area changes.

**Required traits of every new component**:

- Follows the per-component folder structure (`ComponentName/ComponentName.svelte + ComponentName.ts`).
- `ComponentName.ts` contains the exported Props interface + all supporting types with rich, type-accurate TSDoc.
- The `.svelte` file imports its own types from the sibling `ComponentName.ts` (never does `import('.../Foo.svelte').SomeType`).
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
pnpm prepack            # library build + publint (what consumers get)
pnpm build              # full site + library
pnpm build-storybook
```

**Never** use `npm run ...` or `npx ...` inside this repo (except where a tool explicitly demands it, which is rare).

**Known minor inconsistency** (as of plan creation): `package.json` still contains two internal `"npm run"` strings in the `build` and `test` scripts. Prefer fixing them to `pnpm` when you touch the file.

---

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

When in doubt, open an existing component folder (e.g. `buttons/Button/`) + the module barrel (`buttons/index.ts`) and copy the structure.

---

## References & Further Reading

- [README.md](./README.md) — human onboarding + usage examples
- [llms.txt](./llms.txt) — optimized for Context7 and other LLMs
- cybercore-css docs & demo: https://sebyx07.github.io/cybercore-css/
- Global pnpm rule: `~/.grok/memory/MEMORY.md`
- Svelte 5 runes + snippets docs
- Storybook Svelte CSF addon docs

---

**Last updated**: 2026 (added import ordering, per-component folder structure with companion `.ts` type files, and TSDoc requirements for Context7 fidelity)

Keep this file concise, accurate, and up-to-date as the project evolves. It is the single source of truth for how Grok should behave inside this codebase.
