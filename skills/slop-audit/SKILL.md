---
name: slop-audit
description: Repo-wide scan for AI slop patterns. Use when the user asks for a slop audit, deslop audit, or repo-wide cleanup opportunities.
---

# Slop Audit

Audit the repository for concrete, evidence-backed slop. Report only; do not
edit.

Prioritize high-signal findings:

- repeated wrappers or helpers that add no behavior
- unused configuration, flags, fallbacks, dependencies, or env knobs
- duplicated transforms or parallel implementations
- generic comments/logs/docstrings that obscure real behavior
- tests that lock mocks or snapshots instead of behavior
- fake robustness hiding broken states
- local layer violations that are small enough to fix intentionally

Do not turn the audit into an architecture crusade. Skip taste-only issues and
anything that would require broad design work without user approval.

End with:

```md
# Slop Audit

## Summary
- High: <n>
- Medium: <n>
- Low: <n>

## Findings
- [Severity] `path:line` — <signal>. Smallest safe move: <move>.

## First Move
<the one fix that removes the most residue with the least risk>
```

If clean, say `Clean` and stop.
