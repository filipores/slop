---
name: slop
description: Minimal review and refactor skill for AI slop after code changes. Use after edits, before handoff/commit, or when the user asks for "slop", "slop scan", "deslop", "review simplify", "refactor slop", or "Slop Scan".
---

# Slop Scan

Scan and refactor code changes for artificial, overbuilt, or speculative patterns. Goal: lean, elegant, maintainable code. Do not turn this into an architecture crusade.

## Flow

1. Determine scope with `git diff --name-only` and read the relevant changed hunks.
2. Check real code against real context. No gut-feel findings.
3. Refactor autonomously only when the simplification is local, obvious, and low-risk.
4. Before every patch, prefer the smallest safe change; preserve behavior.
5. Run the narrowest useful test/lint command afterwards; only list it without running when there is a reason.

## Refactor Autonomy

May be changed autonomously:

- remove dead or duplicate helper functions
- inline unnecessary wrappers or indirections
- delete or concretize generic comments/logs
- shorten control flow when behavior stays the same
- remove speculative parameters/flags when unused and not part of an API contract
- trim tests toward observable behavior instead of implementation details

Do not change autonomously; report instead:

- public APIs, data models, persistence schemas, or external payloads
- business-safety guards, idempotency, retry, rate-limit, or audit trails
- responsibility in the wrong layer when the safe move is larger than local
- larger architecture moves across multiple modules
- behavior whose business meaning is unclear

## Scan Lens

Only flag evidence-backed slop signals:

- unnecessary abstractions, wrappers, managers, helpers, or interfaces
- speculative options, flags, fallbacks, retry/cache logic without current need
- new dependencies, env knobs, or configuration without current caller/ops need
- responsibility in the wrong layer: entrypoint decides, orchestrator contains domain logic, adapter/store contains policy
- generic comments, docstrings, logs, or names that say nothing concrete
- fake robustness: catch-all handling, silent defaults, broad optionals/`any`, or fallback data that hides broken states
- duplicated transformations instead of one clear data shape
- test theater: over-mocking, snapshots, or `called-with` assertions instead of observable behavior
- broad refactors not forced by the defect or feature

## Do Not Count as Slop

- existing project patterns, as long as they are used consistently locally
- explicitly required guards for business safety, idempotency, retries, or external APIs
- clear, short tests for real regressions

## Severity

- High: hides errors, violates boundaries, or risks business/data loss
- Medium: unnecessary abstraction, config, dependency, or test bloat
- Low: naming, comment, log, or small structural slop

## Output

Keep it short in English:

```markdown
# Slop Scan

## Result
Clean | Refactored | Fix recommended

## Changed
- `path` — <small simplification and why behavior stays the same>.

## Findings
- [Severity] `path:line` — <concrete signal>. Suggestion: <smallest change>.

## Kept
- <intentionally kept because ...>

## Verification
- <command or "not run: reason">
```

If there are no evidence-backed findings and nothing was refactored, say `Clean` and stop.
