---
status: "implemented"
executed: true
evidence: ["tests/unit/delivery/recovery/owner-completion/observe.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1353"
topics: ["delivery-and-recovery"]
digest: "c4961d016efaac593c4beac7090e71c03a04a31e4d8a9e8bf8e1c7b438e8c32a"
---

# Retire a job whose issue is closed as completed

## Problem

A GitHub job with no pull request of its own stayed blocked after a person closed its issue as
completed. Four retirement routes existed and each asked for evidence this case lacks: an unstarted
job, the job's own pull request, or a retained worktree with a closing pull request, an ownership
proof and a saved quota-refusal proof. All four also sat behind the runtime-only switch, so the
Office's own project ran none of them.

## Decision

D3 of the harness simplification plan: an issue closed as completed retires its Office job without
a closing pull request or an ownership proof, provided the job has no pull request of its own and
no unsettled write.

## Change

1. `server/delivery/recovery/owner-completion/observe.ts`: rewritten in place to the one rule,
   `retireCompletedIssues`.
2. `completed-closure.ts` (was `closing-pull.ts`): one read of the job's own issue.
3. `retirement-hold.ts` (was `local-proof.ts`): what still holds a job, read from the stores.
4. `settled-writes.ts`: `settledWrites` reads the Effects that name the ticket; the board helpers
   other callers use are unchanged.
5. Deleted: `attempts.ts`, `historical-candidate.ts`, `historical-refusal.ts` and their tests.
6. `server/delivery/pipeline/observe-prs.ts`: the call runs outside the runtime-only block and reads
   `observableJobs()`.
7. `docs/office-process.md` and `docs/session-awareness.md`: the rule replaces the old route.

## Not in this change

- A `retire-delivery` operator command. Closing the issue as completed is the command.
- Closures as not planned.
- Dependabot alert jobs, which alert intake and the covered-alert closeout settle.
- Restarting a stopped run whose issue is still open (plan step 6).
- The `ownerCompletionWait` field and its readers. Nothing writes it now.

## Verification

- `tests/unit/delivery/recovery/owner-completion/` covers the closure read, each hold, the observer,
  runtime-only triage and a change taken during the read.
- Live: the job for JFusco/the-office#1336 retires after the release that carries this change.
