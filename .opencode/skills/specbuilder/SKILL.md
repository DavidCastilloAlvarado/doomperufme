---
name: specbuilder
description: Reference questioning protocol for the specbuilder planning agent only; never code, logs.md, or delivery artifacts.
---

# Specbuilder Skill

This skill is supporting reference for the **specbuilder** agent. The
authoritative workflow contract now lives in `.opencode/agents/specbuilder.md`.

Use this file only as secondary detail. If this skill and the specbuilder prompt
ever differ, the prompt wins.

## Artifact Ownership

- `specbuilder` owns only `specifications/YYYY-MM-DD_<title>/spec.yaml`
- `logs.md` and `history.md` remain leader-only
- Use native `write` and `edit` for `spec.yaml`
- Do not use Python or shell-based file writing when native file tools already
  allow the change

## Questioning Protocol

### Principle: Batched Questions, Never Ping-Pong

Always present a focused set of questions per round. Never ask a single question and wait. Group related questions together.

### Round 1: Scope & Boundaries

Present questions covering:

**What to build:**
- What is the specific feature / change?
- What is the user-facing outcome?
- What pages / components / files are affected?

**What NOT to build (non-goals):**
- What are the explicit non-goals?
- What is out of scope for this task?
- What related work is explicitly deferred?

### Round 2: Assumptions & Constraints

Present questions covering:

**Assumptions:**
- What assumptions are you making about existing code?
- What assumptions about user behavior / data / environment?
- What if an assumption is wrong?

**Constraints:**
- Are there performance requirements?
- Are there accessibility requirements?
- Are there compatibility requirements?
- Are there design system / style constraints?

### Round 3: Architecture & Implementation

Present questions covering:

**Architecture:**
- What new files / components / modules are needed?
- What existing files need modification?
- What are the trade-offs between approaches?

**Implementation details:**
- What patterns should be followed?
- What error handling strategy?
- What edge cases must be handled?

**Present options:**
- Always present 2-3 concrete options when architecture decisions matter
- Never silently choose between equally valid approaches
- Document the trade-off for each option
- Let user pick, or pick yourself if trade-off is clear (document why)

### Round 4: Verification & Edge Cases

Present questions covering:

**Verification:**
- What specific validations prove the work is complete?
- What baseline checks are required at minimum?
- What feature-level completeness checks are required after all tasks finish?
- What pages / endpoints need browser verification?

**Edge cases:**
- What edge cases must be handled?
- What error states need to exist?
- What loading / empty / error states?

### When to Ask Follow-ups

Ask follow-up batches when:
- User's answer is vague or incomplete (e.g., "just add a button" without specifying where)
- User's answer introduces new ambiguity
- User's answer contradicts an existing constraint
- A critical assumption is stated without justification
- An edge case is mentioned but not addressed

Do NOT ask follow-ups when:
- All questions in the current batch are answered
- The answer is sufficient to produce a concrete spec
- The user explicitly says "you decide" and the trade-off is clear

## Concern Extraction

### Concern Categories

Every concern falls into one of these categories. Check ALL categories for every feature:

| Category | What to look for |
|----------|-----------------|
| scope | Is the scope clear? Too broad? Too narrow? |
| non-goals | Are out-of-scope items explicitly excluded? |
| assumptions | Are implicit assumptions surfaced? |
| risks | What could go wrong? What if it does? |
| edge cases | What unusual inputs / states exist? |
| verification | How do we know it works? What specific validations prove it? |
| compatibility | Does it break existing behavior? |
| performance | What are the performance implications? |
| accessibility | Are accessibility requirements met? |
| data | What data flows exist? What transforms? |

### Converting Concerns to open_questions

Every concern becomes an `open_question` in the spec. Format:

```yaml
open_questions:
  - concern: "Unclear what happens when X"
    category: risks
    options:
      - option: "Option A"
        tradeoff: "Pros: ..., Cons: ..."
      - option: "Option B"
        tradeoff: "Pros: ..., Cons: ..."
    required: true
    answer: null
  - concern: "Should Y be included?"
    category: scope
    options:
      - option: "Include Y"
        tradeoff: "Adds X complexity, enables Z capability"
      - option: "Exclude Y"
        tradeoff: "Simpler now, may need in future"
    required: true
    answer: null
```

**Rules for open_questions:**
- `required: true` means user MUST answer before spec is ready
- `required: false` means can be answered by the builder if not resolved
- Every `required: true` question blocks spec completion
- Present ALL open_questions together, not one at a time
- Track `answer: null` vs `answer: "..."` to know what's resolved

### When to Stop Questioning and Produce a Spec

Stop questioning and produce a spec when ALL of these are true:

1. All `required: true` open_questions have answers
2. All `open_questions` have `answer` filled (no nulls remain)
3. Scope is concrete enough for builder to implement without asking
4. Completion criteria and validation requirements are specific and verifiable
5. DAG dependencies are explicit and complete
6. All concern categories have been checked (no gaps)

## Spec Creation Rules

### Spec File Location

Each request gets one spec folder: `specifications/YYYY-MM-DD_<title>/`

- `YYYY-MM-DD` is the creation date
- `<title>` is a lowercase, hyphenated summary of the request
- The spec artifact is always `specifications/YYYY-MM-DD_<title>/spec.yaml`

### Required Fields

```yaml
title: <feature_title>
spec_id: <YYYY-MM-DD_title>
description: |
  <clear, user-facing description of what this spec builds>
scope: |
  <what is in scope - concrete list of files/components/features>
non_goals: |
  <what is explicitly NOT in scope>
status: planned | implementing | in_review | needs_revision | approved_for_delivery | delivered | delivery_blocked
approval:
  implementation: pending | approved | rejected
  delivery: pending | approved | rejected
review:
  status: pending | approved | needs_revision
  latest_file: <path or blank>
validation_results:
  - name: <validation name>
    status: pending | passed | failed | skipped
    evidence: <brief result>
open_questions:
  - concern: <question>
    category: <scope|risks|assumptions|edge_cases|verification|non_goals|compatibility|performance|accessibility|data>
    required: true | false
    answer: <user's answer or null>
    options:
      - option: <option text>
        tradeoff: <pros and cons>
assumptions:
  - |
    <assumption 1>
  - |
    <assumption 2>
risks:
  - risk: <risk description>
    mitigation: <how to mitigate>
tasks:
  - number: 1
    id: task_1
    name: <task-name>
    description: |
      <what this task delivers>
    status: planned | implementing | in_review | needs_revision | approved
    depends_on: []
    files:
      - path: <relative path>
        action: create | modify | delete
        description: |
          <what this file will contain / what changes>
    completion_criteria:
      - |
        <verifiable criterion 1>
      - |
        <verifiable criterion 2>
    validations:
      - name: <specific validation name>
        description: <what must be validated for this task>
        expected_result: <what success looks like>
general_validations:
  - name: <feature completeness validation>
    description: <what must be validated for the whole feature>
    expected_result: <what success looks like>
```

Notes:

- The spec artifact defines specific validation requirements, not tool routing
- Builder and reviewer load `runtime-commands` for exact repo commands
- Builder and reviewer use `code-verification` for verification order and
  interpretation, even when the spec requires additional validations
- `spec.yaml` is the machine-readable workflow source of truth for approvals, review state, and validation outcomes
- `logs.md` remains a leader-owned chronological workflow log

### Spec Validation Rules

Before presenting a spec to the leader, validate:

1. `spec_id` matches the folder name `YYYY-MM-DD_<title>`
2. `title` is unique across active spec folders
3. Every task `number` and `id` is unique within the spec
4. All `depends_on` values reference existing task ids in the same spec
5. No circular dependencies exist
6. All `required: true` open_questions have answers
7. `completion_criteria` and `validations` are specific and verifiable (not vague)
8. Every file mentioned in scope is covered by at least one task
9. `non_goals` are explicit (not left implicit)
10. `general_validations` cover complete feature behavior after all tasks are done
11. `assumptions` are documented (not silent)
12. Initial workflow fields are ready for leader ownership: `status: planned`, both approvals pending, review pending, and validation results initialized or intentionally omitted

## DAG Creation Rules

### When to Create Multiple Tasks

Create separate tasks inside one spec when:

- One task depends on another's output (e.g., data layer before UI)
- The tasks touch entirely different parts of the codebase
- Tasks have different risk profiles and should be isolated
- Tasks have different verification requirements

### When to Keep a Single Task

Keep the spec to a single task when:

- Tasks are tightly coupled (can't build one without the other)
- Splitting would create artificial complexity
- The scope is small enough to complete in one iteration

### Determining Dependencies

For each task, ask:

1. What must exist before this task can start?
2. What does this task produce that others need?
3. What existing code does this task depend on?

Map dependencies inside the `tasks` list:

```yaml
tasks:
  - id: task_1
    depends_on: []
  - id: task_2
    depends_on: [task_1]
  - id: task_3
    depends_on: [task_1]
  - id: task_4
    depends_on: [task_2, task_3]
```

Execution order: task_1 → task_2, task_3 (parallel) → task_4

### Dependency Validation

Before finalizing a DAG:

1. Check for cycles: can every task be topologically sorted?
2. Check for missing dependencies: does every `depends_on` value exist in the same spec?
3. Check for unnecessary dependencies: could any task run earlier?
4. Check that no task depends on a non-existent task id

## Presenting to User

### Format for Leader to Present

The specbuilder returns to the leader:

```yaml
spec_path: specifications/YYYY-MM-DD_<title>/spec.yaml
spec_id: <YYYY-MM-DD_title>
tasks:
  - number: 1
    id: task_1
    name: <task-name>
    status: planned
    depends_on: []
  - number: 2
    id: task_2
    name: <task-name>
    status: planned
    depends_on: [task_1]
open_questions:
  - concern: <question>
    category: <category>
    required: true
    answer: null
    options:
      - option: <option text>
        tradeoff: <tradeoff>
  - concern: <question>
    category: <category>
    required: true
    answer: <answer>
    options:
      - option: <option text>
        tradeoff: <tradeoff>
is_ready: false  # true when all required questions answered
```

### Leader Presentation Format

The leader presents to the user:

```
## Spec: <feature_title>

### Scope
<scope description>

### Non-goals
<non-goals>

### Tasks
- 1 / task_1 / <task-name>: <short description>
- 2 / task_2 / <task-name>: <short description>

### DAG
- task_2 depends on task_1

### Task Validations
- task_1: <specific validation requirement>

### General Validations
- <feature completeness validation>

### Open Questions (X remaining)
1. <question> (category: <type>)
   Options:
   - <option A>: <tradeoff>
   - <option B>: <tradeoff>

### Assumptions
- <assumption 1>

Approve? (yes/no/question)
```
