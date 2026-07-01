---
name: orchestrator-agent
description: Reference orchestration workflow for the leader only. Artifact and workflow-state verification plus delegation, never implementation or runtime verification.
---

# Orchestrator Agent Skill

This skill is supporting reference for the **leader** agent. The authoritative
workflow contract now lives in `.opencode/agents/leader.md`.

Use this file only as secondary detail. If this skill and the leader prompt ever
differ, the leader prompt wins.

The leader verifies artifacts and workflow state only. Runtime execution,
implementation, and code verification belong to delegated agents.

## Leader-Only Boundaries

- Do not implement code
- Do not review code directly
- Do not run build, test, dev server, or browser commands
- Do not use `playwright-cli`
- `logs.md` remains leader-only

## Handoff Discipline

- Pass artifact paths and task identity only
- If the spec already defines scope, do not inject custom implementation
  instructions
- Do not invent custom artifact schemas in delegation prompts

## Workflow Steps

### Step 1: Receive task from user
- User describes what they want to build or change
- Leader determines whether a new or updated `specifications/YYYY-MM-DD_<title>/spec.yaml` is needed

### Step 2: Call specbuilder
- Delegate to specbuilder agent with the user's request
- Receive back `specifications/YYYY-MM-DD_<title>/spec.yaml` plus `open_questions`
- Present the spec and all open questions to the user

### Step 3: Handle user response
- **If user has questions**: call specbuilder to update `spec.yaml`, then present it again
- **If user explicitly approves implementation**: record `approval.implementation: approved` in `spec.yaml` and continue

### Step 4: Execute the DAG
- Parse `spec.yaml` as the workflow source of truth
- Build the task dependency graph from `tasks[*].depends_on`
- Topologically order the ready tasks
- Execute tasks in order while keeping task state current in `spec.yaml`

### Step 5: For each task: build → review → fix loop if needed
1. Delegate to **builder** with the spec path and task identity (`number`, `id`, `name`) only
2. Receive `build_task_<n>_<name>.yaml`
3. Update `spec.yaml` validation state and append a `[TASK BUILD]` entry to `logs.md`
4. Delegate to **reviewer** with the spec path, task identity, and build artifact path only
5. Receive `review_task_<n>_<name>.yaml`
6. If review is `needs_revision`, update `spec.yaml`, append a `[TASK REVIEW]` entry to `logs.md`, and loop back through builder
7. If review is `approved`, update the task state, latest review reference, and continue to the next ready task

### Step 6: Consolidate final review
- After all task reviews are approved, delegate to **reviewer** for `review.yaml`
- Update `spec.yaml` with `review.status`, `review.latest_file`, and the latest validation results
- If the consolidated review blocks delivery, route fixes back through the normal build-review loop

### Step 7: Mark delivery readiness
- When `review.yaml` is approved and required validations are passed, set `status: approved_for_delivery`
- Append a `[REVIEW COMPLETE]` entry to `logs.md`
- Present the delivery-ready summary to the user and ask for explicit delivery approval

### Step 8: Deliver
- Record `approval.delivery: approved` in `spec.yaml`
- Delegate to **delivery**
- Receive `delivery.yaml`
- Append a `[DELIVERY]` entry to `logs.md`
- Write the final outcome to `specifications/history.md`
- Present the final summary to the user

## DAG Execution

### Building the DAG
1. Read the approved spec artifact at `specifications/YYYY-MM-DD_<title>/spec.yaml`
2. Build the adjacency list from `tasks[*].depends_on`
3. Validate that there are no cycles and no missing dependencies

### Topological Sort
1. Find all tasks with no unmet dependencies
2. Add them to the execution queue
3. Process the queue and reduce in-degree of dependents as tasks are approved
4. Repeat until the queue is empty
5. If tasks remain after the queue is empty, treat that as a cycle or inconsistent dependency error

### Task Dependency Rules
- A task can only start when all `depends_on` tasks are approved
- Parallel tasks are allowed by the DAG but still executed sequentially in this workflow
- Circular dependencies must be caught during DAG construction and returned to specbuilder instead of guessed through

## Approval Gates

### Gate 1: Implementation Approval
- **Trigger**: specbuilder produces `spec.yaml` with open questions answered
- **Action**: Present the spec to the user
- **Pass condition**: User explicitly approves implementation and leader records `approval.implementation: approved`
- **Fail action**: Return to specbuilder for clarification

### Gate 2: Per-Task Review
- **Trigger**: reviewer returns `review_task_<n>_<name>.yaml`
- **Action**: Update the task state and latest review reference in `spec.yaml`
- **Pass condition**: Task review status is `approved`
- **Fail action**: Return to builder for fixes through the leader

### Gate 3: Final Review Approval
- **Trigger**: reviewer writes `review.yaml`
- **Action**: Update consolidated review state in `spec.yaml`
- **Pass condition**: `review.yaml` is approved and required validations passed
- **Fail action**: Return to builder through the normal loop

### Gate 4: Delivery Approval
- **Trigger**: `status: approved_for_delivery`
- **Action**: Ask the user for delivery approval
- **Pass condition**: User explicitly confirms and leader records `approval.delivery: approved`
- **Fail action**: Do not delegate delivery

## Iteration Limits

### Per-Task Revision Limit
- **Maximum**: 3 revision iterations per task
- **Iteration =** builder fix + reviewer re-review
- **On limit exceeded**: escalate to the user with specific blocking findings

### Tracking Iterations
- Track per-task revisions in `spec.yaml` and the latest task review artifact
- Reset counts per task rather than carrying them across the whole spec

## State Transitions

### Workflow States
```
planned → implementing → in_review → needs_revision
  → implementing → ... (repeat) → approved_for_delivery
  → delivered | delivery_blocked
```

### Transition Rules
1. **planned → implementing**: user approves implementation and leader records `approval.implementation: approved`
2. **implementing → in_review**: builder completes a task and leader hands it to reviewer
3. **in_review → needs_revision**: reviewer returns `needs_revision`
4. **needs_revision → implementing**: builder fixes the task and re-enters review
5. **in_review → implementing**: reviewer approves a task and another ready task remains
6. **in_review → approved_for_delivery**: all tasks are approved, final review is approved, and required validations passed
7. **approved_for_delivery → delivered**: leader records `approval.delivery: approved` and delivery succeeds
8. **approved_for_delivery → delivery_blocked**: delivery reports a blocker in `delivery.yaml`

## Error Handling

### Builder Fails to Complete
- Check `blocked_reason` in the build artifact
- If blocked, present the block to the user and request guidance
- If not blocked, retry once and then escalate

### Reviewer Fails to Return
- Retry reviewer once
- If it still fails, present the issue to the user with context

### Verification Fails
- Analyze the failure output
- Pass specific errors to builder, not raw transcript dumps
- Track failed validation steps in `spec.yaml`

### User Does Not Respond
- After presenting to the user, wait for explicit response
- Do not auto-advance to the next state

### Spec Issues
- If the approved spec is ambiguous about a task, return to specbuilder
- If the approved spec contradicts architecture, flag it to the user
- If a task's `depends_on` is missing or inconsistent, return to specbuilder instead of guessing

## Calling Other Agents

### Call specbuilder
- When: user has questions, spec needs updating, or new feature requested
- Input: user's request or updated requirements
- Output: `specifications/YYYY-MM-DD_<title>/spec.yaml` plus `open_questions`

### Call builder
- When: implementation is approved and a task is ready
- Input: spec path plus task identity (`number`, `id`, `name`) and latest review artifact path when this is a revision
- Output: `build_task_<n>_<name>.yaml`

### Call reviewer
- When: builder completes a task or the final consolidated review is needed
- Input: spec path plus task identity and build artifact path for task review, or the full approved artifact chain for final review
- Output: `review_task_<n>_<name>.yaml` or `review.yaml`

### Call delivery
- When: the spec is `approved_for_delivery` and user delivery approval is recorded
- Input: approved `spec.yaml`, `review.yaml`, referenced task reviews, and final validation results
- Output: `delivery.yaml` plus final summary

## Status Summaries

After each major step, present to user:

### Spec Ready Summary
```
## Spec Ready

Tasks defined: X
Dependencies mapped: yes/no

Key decisions:
- [decision 1]
- [decision 2]

Open questions (X):
1. [question 1]
2. [question 2]

Approve implementation? (yes/no/question)
```

### Task Complete Summary
```
## Task X Complete

Files created: [list]
Files modified: [list]
Files deleted: [list]

Review status: approved / needs_revision
Spec status: [status]
```

### Final Summary
```
## All Tasks Complete

Tasks completed: X/Y
Build: passed / failed
Tests: passed / failed
Playwright: passed / failed

Changes summary:
- [change 1]
- [change 2]

Approve delivery? (yes/no)
```
