# Zero atoms → cyber-svelte spec

Reference for porting and migrating atoms from the **zero** app (`client/src/lib/atoms/`) into **cyber-svelte**.

## Purpose

- Document zero usage patterns so cyber-svelte APIs stay compatible.
- Guide agents implementing or consuming these primitives.
- Track port progress via the checklist below.

**Zero source:** `/home/shulk/projects/zero/client/src/lib/atoms/`

---

## Progress checklist

### forms/Input

- [x] source ported
- [x] props match zero spec
- [x] tests pass
- [x] Storybook story
- [x] exported from `cyber-svelte/forms`

### forms/Label

- [x] source ported
- [x] props match zero spec
- [x] tests pass
- [x] Storybook story
- [x] exported from `cyber-svelte/forms`

### forms/Select

- [x] source ported
- [x] props match zero spec
- [x] tests pass
- [x] Storybook story
- [x] exported from `cyber-svelte/forms`

### navigation/Link

- [x] source ported
- [x] props match zero spec
- [x] tests pass
- [x] Storybook story
- [x] exported from `cyber-svelte/navigation`

### navigation/Tabs

- [x] source ported
- [x] props match zero spec
- [x] tests pass
- [x] Storybook story
- [x] exported from `cyber-svelte/navigation`

### typography/Typography

- [x] source ported
- [x] props match zero spec
- [x] tests pass
- [x] Storybook story
- [x] exported from `cyber-svelte/typography`

### feedback/Snackbar

- [x] source ported
- [x] `createNotificationStore` extracted
- [x] tests pass
- [x] Storybook story
- [x] exported from `cyber-svelte/feedback`

### Modal (spec only — no port)

- [x] zero usage documented
- [x] migration guide to `cyber-svelte/overlays`

### Integration

- [x] `AGENTS.md` + `llms.txt` updated with new exports
- [x] `pnpm check` + `pnpm test` + `pnpm build` green

---

## Cross-reference index

| Zero file           | cyber-svelte path        | Import                    |
| ------------------- | ------------------------ | ------------------------- |
| `Input.svelte`      | `forms/Input/`           | `cyber-svelte/forms`      |
| `Label.svelte`      | `forms/Label/`           | `cyber-svelte/forms`      |
| `Select.svelte`     | `forms/Select/`          | `cyber-svelte/forms`      |
| `Link.svelte`       | `navigation/Link/`       | `cyber-svelte/navigation` |
| `Tabs.svelte`       | `navigation/Tabs/`       | `cyber-svelte/navigation` |
| `Typography.svelte` | `typography/Typography/` | `cyber-svelte/typography` |
| `Snackbar.svelte`   | `feedback/Snackbar/`     | `cyber-svelte/feedback`   |
| `Modal.svelte`      | _(no port)_              | `cyber-svelte/overlays`   |

---

## Global agent notes

1. Read [AGENTS.md](../AGENTS.md) before editing. Props live in sibling `.ts` files — never inline in `.svelte`.
2. Preserve zero public API unless this spec is updated and checklist items adjusted.
3. No app-specific imports (`lib/stores`, `svelte-spa-router`) in library code.
4. Run `pnpm check`, `pnpm test`, and add a Storybook story before marking checklist items done.
5. **Modal:** do not modify `overlays/Modal`. Zero migrates to canonical cyber-svelte Modal in a separate task.
6. **Snackbar:** mount `<Snackbar store={...} />` or use `defaultNotificationStore` from `cyber-svelte/feedback`.
7. **Link:** SPA routing (`use:link`) is a consumer concern — library renders plain `<a href>`.

---

## Input

**Today:** `import { Input } from 'lib/atoms'`  
**Target:** `import { Input } from 'cyber-svelte/forms'`

### Props

| Prop          | Type         | Default  | Bindable | Notes                                     |
| ------------- | ------------ | -------- | -------- | ----------------------------------------- |
| `value`       | `string`     | `''`     | yes      | Two-way binding                           |
| `placeholder` | `string`     | `''`     | no       |                                           |
| `type`        | `string`     | `'text'` | no       | e.g. `'color'`                            |
| `disabled`    | `boolean`    | `false`  | no       |                                           |
| `invalid`     | `boolean`    | `false`  | no       | `cyber-input--invalid`, `aria-invalid`    |
| `id`          | `string`     | `''`     | no       | Pairs with `Label forId`                  |
| `oninput`     | handler      | —        | no       | Optional controlled mode                  |
| `...rest`     | native attrs | —        | no       | ARIA combobox attrs, `class`, `onkeydown` |

### Zero usage sites

- `Settings.svelte` — `bind:value`, `id`, `placeholder`
- `Media.svelte` — filter input
- `FileExplorer.svelte` — controlled `value` + `oninput`
- `TagTypeCreateModal.svelte` — form fields, `invalid`, `type="color"`
- `TagTypesTab.svelte` — inline edit
- `TagTypeFilterCombobox.svelte`, `TagCatalogSearchCombobox.svelte`, `TagTypeCellCombobox.svelte` — combobox base with ARIA via `...rest`

### CSS / tokens

- `cyber-input`, `cyber-input--invalid`
- `--cyber-magenta` for invalid outline

### Agent pitfalls

- Do not strip `...rest` — comboboxes pass `role`, `aria-expanded`, `aria-controls`, etc.
- `bind:value` and controlled `value`+`oninput` both must work.

---

## Label

**Today:** `import { Label } from 'lib/atoms'`  
**Target:** `import { Label } from 'cyber-svelte/forms'`

### Props

| Prop       | Type      | Default | Bindable |
| ---------- | --------- | ------- | -------- |
| `forId`    | `string`  | `''`    | no       |
| `children` | `Snippet` | —       | no       |

Maps to `<label for={forId}>`.

### Zero usage sites

- `Settings.svelte` — `forId` matches input ids
- `TagTypeCreateModal.svelte` — form labels

### Known gaps

- `Media.svelte`, `TagsCatalogTab.svelte`, `TagReplaceModal.svelte` use raw `<label class="cyber-text-sm cyber-uppercase">` instead of `Label`.

### Agent pitfalls

- Keep `forId` prop name (zero compat) — maps to HTML `for`, not `for` prop (Svelte reserved).

---

## Select

**Today:** `import { Select } from 'lib/atoms'`  
**Target:** `import { Select } from 'cyber-svelte/forms'`

### Props

| Prop       | Type                                 | Default | Bindable |
| ---------- | ------------------------------------ | ------- | -------- |
| `options`  | `{ value: string; label: string }[]` | `[]`    | no       |
| `value`    | `string`                             | `''`    | yes      |
| `id`       | `string`                             | `''`    | no       |
| `disabled` | `boolean`                            | `false` | no       |
| `...rest`  | native attrs                         | —       | no       |

### Zero usage sites

- `Settings.svelte` — security level dropdown
- `Media.svelte` — type filter
- `TagsCatalogTab.svelte` — blacklist filter

### CSS / tokens

- `cyber-field` wrapper with chevron `::after`
- `cyber-input` on `<select>`

---

## Link

**Today:** `import { Link } from 'lib/atoms'`  
**Target:** `import { Link } from 'cyber-svelte/navigation'`

### Props

| Prop       | Type         | Default | Bindable |
| ---------- | ------------ | ------- | -------- |
| `href`     | `string`     | `''`    | no       |
| `external` | `boolean`    | `false` | no       |
| `children` | `Snippet`    | —       | no       |
| `...rest`  | anchor attrs | —       | no       |

When `external={true}`: `target="_blank"` + `rel="noopener noreferrer"`.

### Zero usage sites

- `Settings.svelte` — external docs link only

### Library divergence

- Zero uses `svelte-spa-router` `use:link` for internal links. cyber-svelte renders plain `<a href>`. Consumers add `use:action` or router wrapper for SPA.

### Agent pitfalls

- Do not add `svelte-spa-router` as dependency.
- Document SPA wrapper in zero migration task.

---

## Tabs

**Today:** `import { Tabs } from 'lib/atoms'`  
**Target:** `import { Tabs } from 'cyber-svelte/navigation'`

### Props

| Prop       | Type                              | Default  | Bindable |
| ---------- | --------------------------------- | -------- | -------- |
| `tabs`     | `{ id: string; label: string }[]` | required | no       |
| `value`    | `string`                          | `''`     | yes      |
| `children` | `Snippet`                         | —        | no       |

Auto-selects `tabs[0].id` when `value` is empty.

### Zero usage sites

- `Tags.svelte` — `bind:value={activeTab}` + `{#if}` panels
- `VideoMediaDetails.svelte` — Info / Tags panels

### CSS / tokens

- `cyber-btn cyber-btn--sm cyber-btn--ghost` triggers
- `--primary-color` for active tab

### Agent pitfalls

- `$effect` auto-init must not overwrite parent-provided `bind:value` once set.

---

## Typography

**Today:** `import { Typography } from 'lib/atoms'` (exported, rarely used externally)  
**Target:** `import { Typography } from 'cyber-svelte/typography'`

### Props

| Prop       | Type                           | Default    | Bindable |
| ---------- | ------------------------------ | ---------- | -------- |
| `level`    | `1 \| 2 \| 3 \| 4 \| 5 \| 6`   | `4`        | no       |
| `as`       | `'h1'…'h6' \| 'p' \| 'span'`   | `h{level}` | no       |
| `variant`  | `'title' \| 'body' \| 'label'` | —          | no       |
| `id`       | `string`                       | —          | no       |
| `class`    | `string`                       | `''`       | no       |
| `children` | `Snippet`                      | —          | no       |

### Zero usage

- Internal: zero `Modal.svelte` title via `variant="title"`.
- No external `lib/atoms` imports today.

---

## Snackbar

**Today:** `import { Snackbar } from 'lib/atoms'`  
**Target:** `import { Snackbar, createNotificationStore } from 'cyber-svelte/feedback'`

### Props

| Prop    | Type                | Default                    | Bindable |
| ------- | ------------------- | -------------------------- | -------- |
| `store` | `NotificationStore` | `defaultNotificationStore` | no       |

### Store API (`createNotificationStore`)

| Method    | Signature                                                | Notes         |
| --------- | -------------------------------------------------------- | ------------- |
| `push`    | `(message: string, variant?: 'error' \| 'info') => void` | Appends toast |
| `dismiss` | `(id: number) => void`                                   | Removes by id |
| `items`   | `NotificationItem[]`                                     | Reactive list |

### Zero usage sites

- `Tags.svelte` — `<Snackbar />` mount-only
- Tag modals push via `notificationStore.push()` (zero app store)

### CSS / tokens

- `snackbar-host` fixed bottom-right
- `glass-card`, `snackbar--error` / `snackbar--info`
- Dismiss uses `×` character (no lucide dependency)

### Agent pitfalls

- Store must be instance-based (`createNotificationStore`) for test isolation.
- Export `defaultNotificationStore` for drop-in zero parity.

---

## Modal (spec only)

**Today:** `import { Modal } from 'lib/atoms'`  
**Target:** `import { Modal } from 'cyber-svelte/overlays'` (canonical — **do not port zero Modal**)

### Zero props (reference)

| Prop         | Type         | Default   | Notes                     |
| ------------ | ------------ | --------- | ------------------------- |
| `open`       | `boolean`    | `false`   | Gates render              |
| `title`      | `string`     | required  | Via Typography internally |
| `titleLevel` | `1–6`        | `4`       | Heading level             |
| `panelWidth` | `string`     | `'28rem'` | CSS var                   |
| `onCancel`   | `() => void` | required  | Escape key                |
| `children`   | `Snippet`    | —         | Body only, no footer      |

### Zero usage sites

- `TagTypeCreateModal.svelte`
- `TagReplaceModal.svelte` — `panelWidth="40rem"`
- `TagsCatalogTab.svelte` — delete confirmation

### Migration to cyber-svelte Modal

| Zero prop / behavior  | cyber-svelte Modal                                       |
| --------------------- | -------------------------------------------------------- |
| `open`                | `bind:open`                                              |
| `title`               | `title` (string)                                         |
| `panelWidth`          | `width` (string or number)                               |
| `onCancel`            | `onCancel` (also sets `open = false`)                    |
| No footer / body-only | `footer={null}`                                          |
| `titleLevel`          | Use `Typography` in custom body, or plain `title` string |
| Escape dismiss        | Built-in via native `<dialog>`                           |
| Div overlay           | Native `<dialog>` + top layer                            |

### Agent notes

- Zero migration is a **separate zero-repo task**.
- Do not modify `src/lib/components/overlays/Modal/` during atom port.
