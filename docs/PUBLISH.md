# Publishing cyber-svelte to Verdaccio

Runbook for publishing the library to the local Verdaccio registry. Use **pnpm only** — never `npm publish`, `bun publish`, or `npx npm publish`.

## Registry configuration

| Setting       | Value                                                                     |
| ------------- | ------------------------------------------------------------------------- |
| Package name  | `cyber-svelte`                                                            |
| Registry      | `http://localhost:4873/` (see `publishConfig.registry` in `package.json`) |
| Build output  | `dist/` (produced by `pnpm prepack`)                                      |
| Pack artifact | `cyber-svelte-<version>.tgz` at repo root                                 |

---

## Quick checklist

Copy and follow in order:

```bash
# 1. Check last published version on Verdaccio
pnpm view cyber-svelte version --registry http://localhost:4873/

# 2. Compare with package.json "version" — bump semver if needed (see table below)
#    Edit package.json manually before continuing.

# 3. Pre-publish checks
pnpm check
pnpm lint
pnpm test

# 4. Build, optionally verify tarball, publish
pnpm prepack
pnpm pack   # optional — inspect tarball locally
pnpm publish --registry http://localhost:4873/ --no-git-checks

# 5. Cleanup build artifacts
rm -rf dist/
rm -f cyber-svelte-*.tgz
```

---

## Step 1 — Check last published version

Query Verdaccio for the version currently on the registry:

```bash
pnpm view cyber-svelte version --registry http://localhost:4873/
```

Compare the result against `"version"` in [`package.json`](../package.json).

- If the command fails (connection refused, 404 on first publish), ensure Verdaccio is running locally, then retry.
- On first publish, any valid semver in `package.json` is acceptable.
- On subsequent publishes, `package.json` version must be **strictly greater** than the registry version.

---

## Step 2 — Bump semver in package.json

Edit `"version"` in `package.json` manually. Do **not** use `npm version` unless the user explicitly requests it.

| Bump      | When to use                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------------- |
| **patch** | Bug fixes, style tweaks, docs-only changes, non-breaking internal refactors                                   |
| **minor** | New components, new props, new export paths — all backward-compatible                                         |
| **major** | Breaking API changes: removed/renamed props, changed export paths, peer dependency bumps that break consumers |

Rules:

- Never republish the same version — Verdaccio will reject or overwrite unpredictably.
- The new version must be higher than the registry version from Step 1.

---

## Step 3 — Pre-publish checks

Run the full quality gate before building:

```bash
pnpm check
pnpm lint
pnpm test
```

All three must pass. Fix failures before publishing.

---

## Step 4 — Build, pack, and publish

```bash
pnpm prepack          # svelte-kit sync + svelte-package + publint → dist/
pnpm pack             # optional: creates cyber-svelte-<version>.tgz for local inspection
pnpm publish --registry http://localhost:4873/ --no-git-checks
```

Notes:

- `pnpm prepack` is the library build (`dist/`). You do **not** need `pnpm build` (that also builds the SvelteKit showcase site).
- `publishConfig.registry` in `package.json` already points at Verdaccio; the explicit `--registry` flag is included for clarity.
- `--no-git-checks` skips git cleanliness checks that can block publish in dev workflows.
- **Auth required** — local Verdaccio config sets `publish: $authenticated` (see `~/.config/verdaccio/config.yaml`). Install works without login; publish does not.
- One-time login (Option A — recommended):
  ```bash
  npm adduser --registry http://localhost:4873/
  # username / password / email — any values for local dev
  npm whoami --registry http://localhost:4873/   # should print your username
  ```
  Token is stored in `~/.npmrc` as `//localhost:4873/:_authToken=...`. `pnpm publish` and `npm publish` both use it.
- Existing htpasswd user but forgot password: use `npm login --registry http://localhost:4873/` with that username, or register another user via `npm adduser`.

---

## Step 5 — Cleanup artifacts

After a successful publish, remove local build outputs:

```bash
rm -rf dist/
rm -f cyber-svelte-*.tgz
```

- `dist/` is gitignored and rebuilt on the next `pnpm prepack`.
- `.tgz` pack files must **never** be committed to the repository.

---

## Consumer install

After publishing, consumers on the same machine can install with:

```bash
pnpm add cyber-svelte --registry http://localhost:4873/
```

Or configure the registry in `~/.npmrc` if Verdaccio is the default for scoped/unscoped packages.
