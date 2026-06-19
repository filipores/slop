---
name: slop-review
description: Review the current diff or target for concrete AI slop. Use when the user asks for slop review, deslop review, review simplify, or wants findings before editing.
---

# Slop Review

Review code for evidence-backed slop. Do not edit.

Use the Slop lens from `skills/slop/SKILL.md`:

- unnecessary abstractions, wrappers, managers, helpers, or interfaces
- speculative options, flags, fallbacks, retry/cache logic without current need
- new dependencies, env knobs, or configuration without caller/ops need
- generic comments, docstrings, logs, or names
- fake robustness that hides broken states
- duplicated transformations instead of one clear data shape
- test theater instead of observable behavior
- broad refactors not forced by the defect or feature

Do not flag business-safety guards, idempotency, retry, rate-limit, audit trails,
external API validation, useful regression tests, or consistent local patterns.

Output:

```md
# Slop Review

## Result
Clean | Fix recommended

## Findings
- [High|Medium|Low] `path:line` — concrete slop signal. Suggestion: smallest safe fix.

## Kept
- intentionally kept because ...
```

If there are no evidence-backed findings, say `Clean` and stop.
