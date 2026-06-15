---
name: code-quality
description: >-
  Run the full pre-merge quality gate for cyber-svelte: TypeScript check,
  build, ESLint/Prettier, Vitest coverage, SonarQube scan upload, SonarQube
  issue triage and fixes, and Bugbot code review. Use before merging into
  master, when the user asks for code quality, quality gate, or pre-merge checks.
disable-model-invocation: true
---

# Code Quality (pre-merge gate)

Run this skill before merging a feature branch into `master`. Follow phases in order; stop on failure, fix, then resume from the failed step.

For SonarQube MCP examples, prerequisites, and troubleshooting, see [reference.md](reference.md).

## Phase 0 — Preflight

1. Confirm current branch is **not** `master`. Base branch is `master`.
2. `git fetch origin` when network is available; summarize `git diff master...HEAD --stat`.
3. Prerequisites (stop with a clear blocker if missing):
   - `pnpm` on PATH
   - `.env` with `SONAR_TOKEN` (used by `pnpm sonar` via podman `--env-file`)
   - SonarQube at `http://localhost:9000`
   - `podman` for the scanner container

## Phase 1 — Static analysis and build

Run in order. **Stop on first failure.**

| Step       | Command      | Pass criteria                          |
| ---------- | ------------ | -------------------------------------- |
| TypeScript | `pnpm check` | 0 errors                               |
| Lint       | `pnpm lint`  | Prettier + ESLint exit 0               |
| Build      | `pnpm build` | Vite build + prepack / publint succeed |

Note pre-existing warnings in unrelated files but do not block unless introduced on this branch.

## Phase 2 — Tests with coverage

```bash
pnpm test:coverage
```

- All tests pass.
- Confirm `coverage/lcov.info` exists before Phase 3.

## Phase 3 — SonarQube upload

```bash
pnpm sonar
```

- Scanner exits 0.
- Project key: `cyber-svelte` (see `.sonarlint/connectedMode.json`).

## Phase 4 — SonarQube analysis and fix loop

Use **SonarQube MCP** (`user-sonarqube`). Read tool schemas before calling.

1. `get_project_quality_gate_status` — `projectKey: "cyber-svelte"`
2. `search_sonar_issues_in_projects` — `projects: ["cyber-svelte"]`, `issueStatuses: ["OPEN", "CONFIRMED"]`, `severities: ["BLOCKER", "HIGH", "MEDIUM"]` (add `LOW` if gate still failing)
3. `get_component_measures` — `metricKeys: ["coverage", "violations", "bugs", "code_smells", "security_hotspots"]`
4. Optionally `search_files_by_coverage` for uncovered `src/lib` files touched on the branch.

**Triage rules:**

- Fix issues in changed files first (`git diff master...HEAD --name-only`).
- Minimal fixes aligned with `AGENTS.md` (Svelte 5 runes, `ComponentName.ts` types, SCSS only, no Tailwind).
- After fixes: `pnpm format` if needed, then re-run from Phase 1 (or from `test:coverage` for test-only fixes).
- Re-upload Sonar and re-query MCP until quality gate is `OK`, or document non-fixable blockers (suggest `FALSE_POSITIVE` in Sonar UI for false positives — do not hack code).

See [reference.md](reference.md) for MCP payload examples.

## Phase 5 — Code review

Launch **one** Bugbot subagent per `review-bugbot` skill (`~/.cursor/skills-cursor/review-bugbot/SKILL.md`):

- `subagent_type: "bugbot"`, `readonly: true`, `run_in_background: false`
- Prompt: `Full Repository Path: <repo>`, `Diff: branch changes`, `Base Branch: master`
- Triage findings: fix valid issues and re-run affected gate steps, or document disagreements.

## Phase 6 — Merge readiness report

```markdown
## Quality gate — {branch} → master

| Check                  | Status    | Notes                   |
| ---------------------- | --------- | ----------------------- |
| pnpm check             | PASS/FAIL |                         |
| pnpm lint              | PASS/FAIL |                         |
| pnpm build             | PASS/FAIL |                         |
| pnpm test:coverage     | PASS/FAIL | coverage % if available |
| pnpm sonar             | PASS/FAIL |                         |
| SonarQube quality gate | OK/ERROR  |                         |
| Bugbot review          | PASS/FAIL | N critical findings     |

### SonarQube issues fixed

- ...

### Remaining blockers

- ...

### Verdict

READY / NOT READY to merge into master
```

## Quick command

Full gate (no MCP triage or Bugbot):

```bash
pnpm quality
```

Use step-by-step phases when fixing failures in a loop.
