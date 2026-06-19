---
name: slop-loop
description: Parent-controlled slop review/fix loop until clean. Use when the user asks for slop-loop, deslop loop, or repeated slop scan and fix.
---

# Slop Loop

Run a parent-controlled slop scan/fix loop. Default cap: 3 rounds.

Invariants:

- Parent owns orchestration, synthesis, and stop decision.
- Reviewers are fresh-context and read-only.
- Exactly one writer may edit at a time.
- Fix only approved, evidence-backed slop.
- Preserve behavior. No feature work. No commits unless explicitly asked.
- Do not remove business-safety, idempotency, retry, rate-limit, audit, or
  external API guards without explicit approval.

Loop:

1. Baseline with `git status --short` and `git diff --stat`.
2. Scan the current diff/target for Slop findings.
3. Accept only findings evidenced by real code, in scope, and behavior-preserving.
4. Apply the smallest safe fix.
5. Run narrow validation.
6. Repeat until clean, capped, blocked, or feedback becomes optional.

Stop immediately when a proposed fix crosses public APIs, data models,
persistence schemas, external payloads, or broad architecture boundaries.

Final report:

```md
# Slop Loop Result

Status: clean | stopped | capped
Rounds: <n>/<cap>

Changed:
- `path` — <summary>

Validation:
- `<command>` — pass/fail/not run + reason

Removed slop:
- <finding> -> <fix>

Kept/deferred:
- <item or none>
```
