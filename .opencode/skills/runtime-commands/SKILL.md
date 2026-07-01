---
name: runtime-commands
description: Repo-specific runtime and browser verification commands for doomperu. Use before running dev, build, test, or playwright-cli commands in this repo.
---

# Runtime Commands Skill

This skill is the project source of truth for exact runtime and browser
verification commands in this repository.

Use this skill before any repo runtime action.

Runtime commands remain permission-gated. Agents must ask before executing them.

## Boundary

- Covers exact repo runtime and verification commands only
- Does not define file creation or file editing behavior
- Native `write` and `edit` discipline belongs in the agent prompts, not here

## Repo Runtime Commands

- Dev server: `npm run dev`
- Build: `npm run build`
- Test: `npm run test`
- Local app URL: `http://localhost:3000`

## Browser Verification Commands

For this repo, browser verification uses project-specific `playwright-cli`
behavior:

1. `playwright-cli open http://localhost:3000 --headed`
2. `playwright-cli console`
3. Check the red "N Issues" indicator and require `0 issues`
4. `playwright-cli snapshot`
5. `playwright-cli close`

## Server Reuse Versus Start

- Reuse an already running local app at `http://localhost:3000` when available
- If no local server is running, ask permission before starting `npm run dev`
- Stop the local server only if you started it for the current verification run

## Rules

- Do not guess alternate repo commands from memory
- Do not treat `playwright-cli` as a universal tool outside this repo
- If a runtime command is blocked by missing permission or environment setup,
  report the exact blocker instead of improvising
