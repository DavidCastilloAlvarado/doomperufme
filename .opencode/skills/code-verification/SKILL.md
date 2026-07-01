---
name: code-verification
description: Verification order, criteria, and failure interpretation for doomperu. Use runtime-commands for the exact repo commands.
---

# Code Verification Skill

This skill is supporting reference for the **builder** and **reviewer** agents.
The minimum verification contract now lives in their agent prompts.

Use this file only as secondary detail. If this skill and an agent prompt ever
differ, the agent prompt wins.

Load `runtime-commands` before any repo runtime action. This skill defines
verification order, criteria, browser checklist, and failure interpretation.
It is not the source of truth for exact repo commands.

## Build Verification

### Command lookup

Use the exact build command from `runtime-commands`.

### Success criteria
- Build completes without errors
- No TypeScript compilation errors
- No missing dependencies
- Next.js build outputs `.next/` directory

### Failure interpretation
- If TypeScript errors: report file and line of each error
- If dependency errors: identify missing packages
- If Next.js build errors: report the specific build step that failed
- Record build failures clearly before moving to later checks

## Test Verification

### Command lookup

Use the exact test command from `runtime-commands`.

### Test discovery
- `**/*.test.ts`
- `**/*.test.tsx`

### Success criteria
- All tests pass (0 failures)
- All test suites execute
- No skipped tests

### Failure interpretation
- List each failed test with file and line
- Group failures by test suite
- Report assertion errors vs timeout vs compilation errors
- Record test failures clearly before moving to browser verification

## Playwright Browser Verification

### Command lookup and environment

- Use `runtime-commands` for the exact browser commands, local URL, and server
  reuse-versus-start behavior
- `playwright-cli` is project-specific for this repo. Do not assume it in other
  repos

### Workflow

1. Start or reuse the local app server according to `runtime-commands`
2. Open the page with the exact command from `runtime-commands`
3. Check console output and require **0 Errors**
4. Check the red "N Issues" indicator and require **0 issues**
5. Run the snapshot command from `runtime-commands` and verify structure matches expected
6. Close the browser with the exact command from `runtime-commands`

### Pages to verify

| Page | URL | What to verify |
|------|-----|----------------|
| Home (`/`) | `<local-url>/` | Hero + Countdown + News + Duality + About sections present |
| FAQ (`/faq`) | `<local-url>/faq` | FAQ content renders correctly |
| Privacy (`/privacy`) | `<local-url>/privacy` | Privacy policy content renders |
| Terms (`/terms`) | `<local-url>/terms` | Terms of service content renders |

### Page-by-page verification details

#### Home Page (`/`)
- Page title is set correctly
- Hero section is visible
- Countdown timer renders
- News section renders
- Duality section renders
- About section renders
- Navigation links work
- No console errors
- 0 issues in issue indicator

#### FAQ Page (`/faq`)
- Page title is set correctly
- FAQ content is visible and readable
- Navigation links work
- No console errors
- 0 issues in issue indicator

#### Privacy Page (`/privacy`)
- Page title is set correctly
- Privacy policy content is visible
- Navigation links work
- No console errors
- 0 issues in issue indicator

#### Terms Page (`/terms`)
- Page title is set correctly
- Terms of service content is visible
- Navigation links work
- No console errors
- 0 issues in issue indicator

### Snapshot comparison

When verifying snapshot structure:

1. Run the snapshot command from `runtime-commands` to get the current snapshot
2. Compare against expected structure for each page
3. Key elements that must be present:
   - `<html>` root element
   - `<head>` with proper meta tags
   - `<body>` with page content
   - Navigation/header elements
   - Page-specific content elements
4. If snapshot differs significantly: document the difference and flag for review
5. Minor formatting differences (whitespace) are acceptable

## Execution Order

Run verification in this order:

1. Task-specific validations from the spec
2. Build command from `runtime-commands`
3. Test command from `runtime-commands`
4. Browser verification from `runtime-commands` when required by the spec,
   `AGENTS.md`, or app-visible changes

Rules:

- Keep the order fixed so results stay comparable across builder and reviewer runs
- If an earlier step fails, still continue to the next step when it is independently runnable and useful
- If a later step cannot run because a prerequisite or environment requirement is missing, record it as `not_run` and explain the blocker
- Never suppress an earlier failure just because a later step passes

### Verification result format

After running all verifications, produce:

```yaml
build:
  status: passed | failed | not_run
  errors: <if failed, list errors>

tests:
  status: passed | failed | not_run
  total: <number>
  passed: <number>
  failed: <number>
  failures: <list of failed tests if any>

playwright:
  status: passed | failed | not_run
  pages:
    - page: "/"
      url: "<local-url>/"
      console_errors: 0 | <count>
      issues: 0 | <count>
      snapshot_valid: true | false
      errors: <if any>
    - page: "/faq"
      ...

overall: passed | failed
```

### Error handling in verification

- If build fails: report errors, mark overall as `failed`
- If tests fail: list failures, mark overall as `failed`
- If browser verification fails: identify which page(s), report specific errors
- Never hide or suppress errors during verification
- Always run all verification steps in order after task-specific validations
- Continue after a failure only when the next step can still run and adds useful signal; otherwise mark it `not_run`
