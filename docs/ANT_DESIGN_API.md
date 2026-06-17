# Ant Design API Inspiration (Not Implementation)

Guidance for agents and contributors designing **cyber-svelte** component APIs.

## Philosophy

Many consumers know [Ant Design](https://ant.design/components/overview) component APIs. We mirror **familiar prop names and composition patterns** so migration and mental models stay easy.

We **do not** copy:

- Ant Design visuals (cybercore-css owns the look)
- React-specific patterns (`visible` vs controlled state internals, HOCs, `ReactNode`)
- Ant's CSS-in-JS or token naming
- The full Ant ecosystem (Form, Table, etc.)

**Goal:** Ant-like **API surface**, cyberpunk **implementation**.

## Naming map (common props)

| Ant Design concept         | cyber-svelte pattern                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------- |
| `open` / `visible`         | `open: boolean` (controlled; prefer `bind:open` in Svelte)                             |
| `onOk` / `onCancel`        | Callback props: `onOk?: () => void \| Promise<void>`, `onCancel?: () => void`          |
| `okText` / `cancelText`    | `okText?: string`, `cancelText?: string`                                               |
| `confirmLoading`           | `confirmLoading?: boolean` (disables primary action while async)                       |
| `closable`                 | `closable?: boolean` (header close control)                                            |
| `maskClosable`             | `maskClosable?: boolean` (backdrop click dismisses)                                    |
| `width` / `size`           | `width?: string \| number`, `size?: 'sm' \| 'default' \| 'lg' \| 'xl' \| 'fullscreen'` |
| `footer`                   | `footer?: Snippet \| null` — `undefined` = default actions, `null` = hidden            |
| `destroyOnClose`           | `destroyOnClose?: boolean`                                                             |
| `afterClose`               | `afterClose?: () => void`                                                              |
| Tag `color`                | `color?: string` (CSS color / token for custom accent)                                 |
| Tag `closable` / `onClose` | `closable?: boolean`, `onClose?: (e: MouseEvent) => void`                              |
| Tag `onClick`              | `onClick?: (e: MouseEvent \| KeyboardEvent) => void` — label click / Enter / Space     |

## Svelte 5 adaptations

- **Children** are `Snippet`, not strings. In Storybook, use `render` templates + `label` arg — never `args={{ children: 'text' }}`.
- **Slots** map to optional snippets (`footer`, `title` slot later) rather than named React children.
- **Events** are callback props (`onCancel`), not `on:cancel` DOM forwarding, unless passthrough `...rest` applies to native elements.
- **`bind:open`** is supported on Modal for ergonomic local state in apps and stories.

## Intentional divergences

| Area        | Ant Design                                | cyber-svelte                                            |
| ----------- | ----------------------------------------- | ------------------------------------------------------- |
| Variants    | `type="primary"` etc.                     | `variant: 'primary' \| 'danger' \| ...` (button family) |
| Theme       | ConfigProvider                            | `<CyberTheme defaults={{ ... }} vars={{ ... }}>`        |
| Modal shell | React Portal + div                        | Native `<dialog>` + `showModal()` / top layer           |
| Styling     | antd CSS                                  | cybercore-css tokens + component SCSS augmentation      |
| Tag removal | `onClose` prevents close if returns false | `onClose` fires; parent removes tag from list           |

## Per-component notes

### Modal (`cyber-svelte/overlays`)

Ant Design [Modal](https://ant.design/components/modal) parity targets:

- Controlled `open`, `title`, default OK/Cancel footer, `confirmLoading`, `maskClosable`, `closable`, sizes, custom `width`, `destroyOnClose`, `afterClose`.
- **Overflow:** body wrapper uses `overflow: visible`; only inner scroll region scrolls — so autocompletes/dropdowns are not clipped (unlike div-overlay modals with `overflow: auto` on the panel).

### Tag (`cyber-svelte/tag`)

Ant Design [Tag](https://ant.design/components/tag) parity targets:

- `color` for custom accent (CSS `--tag-accent`).
- `closable` + `onClose` for removable tags; close button stays vertically centered when label wraps (`inline-flex` + `align-items: center`).
- `onClick` for clickable tags (label area + keyboard Enter/Space); close clicks do not bubble to `onClick`.

## Adding new components

1. Check Ant Design docs for the closest component.
2. List props consumers expect; map to Svelte 5 types in `ComponentName.ts` with accurate TSDoc.
3. Implement with cybercore classes + `data-*` + SCSS augmentation.
4. Document divergences in this file and in `llms.txt`.
