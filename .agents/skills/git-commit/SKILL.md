---
name: git-commit
description: 'Execute git commit with conventional commit message analysis, intelligent staging, and message generation. Use when user asks to commit changes, create a git commit, or mentions "/commit". Supports: (1) Auto-detecting type and scope from changes, (2) Generating conventional commit messages from diff, (3) Interactive commit with optional type/scope/description overrides, (4) Intelligent file staging for logical grouping'
---

# Git Commit with Conventional Commits

## Overview

Create standardized, semantic git commits using the Conventional Commits specification. Analyze the actual diff to determine appropriate type, scope, and message.

## Speed: Chain Commands

Minimize tool calls by chaining commands with `;` in PowerShell.

### Step 1 — Gather info (1 tool call)

```powershell
git status; git diff
```

### Step 2 — Stage, commit, verify (1 tool call)

```powershell
# All files
git add .; git commit -m "<type>(scope): <description>"; git status

# Only specific files (quote paths with parentheses for PowerShell)
git add "src/lib/foo.ts" "src/app/bar.tsx"; git commit -m "<type>(scope): <description>"; git status
```

**Total: 2 tool calls.** Never split these into 5–6 separate calls.

## File Filtering (only / except)

The user may specify files to include or exclude in their commit request.

### `only:` — commit only listed files

```powershell
# Step 1: get status + diff of only those files
git status; git diff "path/to/file1" "path/to/file2"

# Step 2: stage only those files, commit, verify
git add "path/to/file1" "path/to/file2"; git commit -m "..."; git status
```

### `except:` — commit everything except listed files

```powershell
# Step 1: get status + diff
git status; git diff

# Step 2: stage all, unstage excluded, commit, verify
git add .; git reset HEAD "path/to/excluded"; git commit -m "..."; git status
```

**PowerShell note:** Always double-quote paths containing `(`, `)`, or `[` characters (e.g. `"src/app/s/[tenantSlug]/(tenant)/..."`).

## Conventional Commit Format

```
<type>(optional scope): <description>

[optional body]

[optional footer(s)]
```

## Commit Types

| Type       | Purpose                        |
| ---------- | ------------------------------ |
| `feat`     | New feature                    |
| `fix`      | Bug fix                        |
| `docs`     | Documentation only             |
| `style`    | Formatting/style (no logic)    |
| `refactor` | Code refactor (no feature/fix) |
| `perf`     | Performance improvement        |
| `test`     | Add/update tests               |
| `build`    | Build system/dependencies      |
| `ci`       | CI/config changes              |
| `chore`    | Maintenance/misc               |
| `revert`   | Revert commit                  |

## Breaking Changes

```
# Exclamation mark after type/scope
feat(api)!: remove deprecated endpoint

# BREAKING CHANGE footer
feat(config): allow config to extend other configs

BREAKING CHANGE: `extends` key behavior changed
```

## Generate Commit Message

Analyze the diff to determine:

- **Type**: What kind of change is this? (`feat`, `fix`, `refactor`, etc.)
- **Scope**: What area/module is affected in parentheses `(scope)` (e.g., `db`, `api`, `auth`).
- **Description**: One-line summary of what changed (present tense, imperative mood, <72 chars).

### Example Commit Messages

- `refactor(db): encapsulate shift resolution logic in current-shift-emittor`
- `feat(forms): add dynamic schema validation for submission fields`
- `fix(db): resolve connection pool leakage under high load`

## Best Practices

- One logical change per commit
- Present tense: "add" not "added"
- Imperative mood: "fix bug" not "fixes bug"
- Reference issues: `Closes #123`, `Refs #456`
- Keep description under 72 characters
- **Never commit secrets** (.env, credentials.json, private keys)

## Git Safety Protocol

- NEVER update git config
- NEVER run destructive commands (--force, hard reset) without explicit request
- NEVER skip hooks (--no-verify) unless user asks
- NEVER force push to main/master
- If commit fails due to hooks, fix and create NEW commit (don't amend)
