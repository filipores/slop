<p align="center">
  <img src="assets/social-preview.png" width="640" alt="Slop">
</p>

<h1 align="center">Slop</h1>

<p align="center">
  <em>Smells like fake work.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-0.1.0-111111?style=flat-square" alt="Version 0.1.0">
  <img src="https://img.shields.io/badge/license-MIT-111111?style=flat-square" alt="MIT license">
</p>

---

You know it. A wrapper around a wrapper. A fallback nobody asked for. A comment
that explains nothing. A test that proves the mock was called, not that the
thing works.

Slop puts the slime monster inside your AI agent: it smells fake work and leaves
only the code that had a reason to exist.

Inspired by [Ponytail](https://github.com/DietrichGebert/ponytail) and
[Sheepdog](https://github.com/filipores/sheepdog).

Ponytail asks: **Does this need to exist?**  
Sheepdog asks: **Does this belong here?**  
Slop asks: **Is this real work, or just residue?**

## What it cuts

Slop scans recent code changes for artificial, overbuilt, or speculative patterns
and trims only what the code proves is safe to trim:

- unnecessary wrappers, helpers, managers, or interfaces
- speculative flags, options, env knobs, fallbacks, dependencies, or caches
- generic comments, docstrings, logs, and names
- fake robustness that hides broken states
- duplicated transformations instead of one clear data shape
- test theater that checks mocks instead of behavior
- broad refactors not forced by the actual defect or feature

## What it keeps

Slop is not a minimalism stunt. It does not cut:

- business-safety guards
- idempotency, retry, rate-limit, or audit trails
- external API validation and defensive boundaries
- clear regression tests
- established local project patterns

If the safe move crosses module boundaries or changes a public contract, Slop
reports it instead of editing.

## Scan format

```md
# Slop Scan

## Result
Clean | Refactored | Fix recommended

## Changed
- `path` — small simplification and why behavior stays the same.

## Findings
- [Severity] `path:line` — concrete slop signal. Suggestion: smallest change.

## Kept
- intentionally kept because ...

## Verification
- command or "not run: reason"
```

## Commands

| Command | What it does |
|---|---|
| `/slop [on | off | status]` | Set/report Slop mode. |
| `/slop-review` | Review the current diff or target for Slop findings. |
| `/slop-audit` | Repo-wide Slop scan. |
| `/slop-loop` | Review -> fix -> review until clean or stopped. |
| `/slop-debt` | List accepted Slop markers. |
| `/slop-help` | Quick reference. |

## Accepted slop

Sometimes a release needs to keep a little residue. Mark it so agents do not
copy it as a pattern:

```py
# slop: accepted, <reason>; trigger: <when to remove>
```

No reason, no trigger = not accepted slop.

## Install

### Claude Code

```text
/plugin marketplace add filipores/slop
/plugin install slop@slop
```

### Codex

```bash
codex plugin marketplace add filipores/slop
codex
```

Open `/plugins`, select the Slop marketplace, install Slop, review and trust
hooks, then start a new thread.

### Pi agent harness

```bash
pi install git:github.com/filipores/slop
```

## Development

```bash
npm test
```

## License

MIT.
