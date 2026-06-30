# Doom Peru


this project is a webpage that show a counter
as a main feature in the homepage


## what is it contains:
- reference for style, fonts and colors only in `local/`
- deploy using docker
- deploy on gcp when merge to main using cloudRun

## What never commit:
- artifacts at local, specifications


## Reliable coding
As an agent you always implement using this skills
- context7 : for exact documentation, never guess api integrations or library implementations.
- runtime-commands: source of truth for this repo runtime commands like `npm run dev`, `npm run build`, `npm run test`, and `playwright-cli`. Runtime commands still require user permission before execution.
- playwright-cli: use --headed flag to visualize what are you doing
- imggen-image-generation: use when the user asks to create, generate, or edit images for the project. Located in `generator/` with `poetry run --directory generator imggen`.

This duplication is intentional reinforcement for this repo.

## Playwright CLI Verification Checklist
At the end of every implementation, verify with playwright-cli:
1. Open the page: `playwright-cli open http://localhost:3000`
2. Check console for errors: `playwright-cli console` — must show **0 Errors**
3. Check the red "N Issues" indicator (bottom-left corner of the page) — must show **0 issues**
4. Verify snapshot structure: `playwright-cli snapshot`
5. Close browser: `playwright-cli close`

If the red "N Issues" indicator shows any number greater than 0, investigate and fix before marking work as complete.

# Rules

## 1. User approval gating:

always ask the user before implementing code

## 2. implemente test at the end of the implementation after user approval

## 3. write scalable code, with right arquitecture

## 4. avoid complexity higher than 7 with if else coding, instead create functions, clases, etc

