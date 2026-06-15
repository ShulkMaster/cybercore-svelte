# Code Quality — Reference

## Prerequisites

| Requirement               | Check                                                                           |
| ------------------------- | ------------------------------------------------------------------------------- |
| `pnpm`                    | `pnpm --version`                                                                |
| `.env` with `SONAR_TOKEN` | File exists; token set for `http://localhost:9000`                              |
| SonarQube server          | `curl -s -o /dev/null -w '%{http_code}' http://localhost:9000` → `200` or `302` |
| `podman`                  | `podman --version`                                                              |
| Project key               | `cyber-svelte`                                                                  |

Dashboard: http://localhost:9000/dashboard?id=cyber-svelte

## Commands

| Command              | Purpose                                                 |
| -------------------- | ------------------------------------------------------- |
| `pnpm quality`       | Full gate: check → lint → build → test:coverage → sonar |
| `pnpm test:coverage` | Vitest with LCOV output to `coverage/lcov.info`         |
| `pnpm sonar`         | Upload analysis to local SonarQube                      |

During fix loops, run individual steps instead of `pnpm quality` to save time.

## SonarQube MCP (`user-sonarqube`)

Read each tool schema under the MCP descriptors before calling.

### Quality gate

```json
{
	"projectKey": "cyber-svelte"
}
```

Tool: `get_project_quality_gate_status`

### Open issues

```json
{
	"projects": ["cyber-svelte"],
	"issueStatuses": ["OPEN", "CONFIRMED"],
	"severities": ["BLOCKER", "HIGH", "MEDIUM"],
	"ps": 100
}
```

Tool: `search_sonar_issues_in_projects`

Paginate with `p` when `paging.total` exceeds `pageSize`.

### Measures

```json
{
	"projectKey": "cyber-svelte",
	"metricKeys": ["coverage", "violations", "bugs", "code_smells", "security_hotspots", "ncloc"]
}
```

Tool: `get_component_measures`

### Low coverage on changed files

Tool: `search_files_by_coverage` — filter results against `git diff master...HEAD --name-only`.

### Other useful tools

- `search_my_sonarqube_projects` — confirm project exists
- `analyze_code_snippet` — understand a specific rule violation
- `get_file_coverage_details` — line-level coverage for a file

## Troubleshooting

| Symptom                         | Likely cause                               | Fix                                                                                      |
| ------------------------------- | ------------------------------------------ | ---------------------------------------------------------------------------------------- |
| `pnpm sonar` auth error         | Missing or invalid `SONAR_TOKEN` in `.env` | Regenerate token in SonarQube UI → My Account → Security                                 |
| Connection refused `:9000`      | SonarQube not running                      | Start local SonarQube instance                                                           |
| `podman: command not found`     | Container runtime missing                  | Install podman or run scanner another way                                                |
| No `coverage/lcov.info`         | Tests failed or coverage not enabled       | Fix tests; run `pnpm test:coverage`                                                      |
| Empty / stale coverage in Sonar | LCOV path wrong or scan before coverage    | Ensure `sonar.javascript.lcov.reportPaths=coverage/lcov.info`; run coverage before sonar |
| Quality gate ERROR on coverage  | Threshold not met                          | Add tests for uncovered `src/lib` files on the branch                                    |
| Browser tests flaky             | Playwright timing                          | Re-run `pnpm test:coverage`; investigate single failing test                             |

## Coverage scope

Vitest coverage includes `src/lib/**/*.{ts,svelte}` and excludes tests, stories, and `node_modules`. Sonar sources are `src/lib` only (see `sonar-project.properties`).

## When to use `pnpm quality` vs phases

- **First run or after many fixes**: `pnpm quality` for a clean end-to-end pass.
- **Iterating on one failure**: Re-run only the failed step and downstream steps (e.g. fix lint → `pnpm lint` → continue from build).
- **Sonar fix loop**: After code fixes, run `pnpm test:coverage && pnpm sonar`, then MCP queries — skip check/lint/build if unchanged.
