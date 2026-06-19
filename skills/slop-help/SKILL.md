---
name: slop-help
description: Show Slop command and scan-lens quick reference.
---

# Slop Help

Slop asks: **Is this real work, or just residue?**

Commands:

- `/slop [on|off|status]` — set/report mode
- `/slop-review` — review current diff or target
- `/slop-audit` — repo-wide scan
- `/slop-loop` — review -> fix -> review until clean or stopped
- `/slop-debt` — list accepted slop markers
- `/slop-help` — show this reference

Cut:

- unnecessary wrappers/helpers/indirections
- speculative config, flags, fallbacks, deps, caches
- generic comments/logs/names
- fake robustness and swallowed broken states
- duplicated transforms
- mock theater and brittle snapshots
- broad refactors not forced by the task

Keep:

- business-safety guards
- idempotency, retry, rate-limit, audit trails
- external API validation
- useful regression tests
- consistent local project patterns

Marker:

```text
slop: accepted, <reason>; trigger: <when to remove>
```
