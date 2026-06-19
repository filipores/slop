---
name: slop-debt
description: List accepted slop markers. Use when the user asks for slop debt, accepted slop, or cleanup markers.
---

# Slop Debt

Find accepted slop markers and report them. Do not edit.

Marker format:

```text
slop: accepted, <reason>; trigger: <when to remove>
```

Search the repository while skipping `.git`, `node_modules`, build output, and
vendored/generated files when obvious.

Group by file and flag malformed markers:

- `no-reason`
- `no-trigger`
- `expired-trigger` when the trigger is plainly already true

End with counts and the first safe cleanup candidate.
