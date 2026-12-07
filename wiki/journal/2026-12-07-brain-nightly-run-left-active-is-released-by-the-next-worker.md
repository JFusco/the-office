---
title: A Brain nightly run left active is released by the next night's worker
date: 2026-12-07
topics: [delivery-and-recovery]
plans: [2026-12-07-office-harness-simplification-the-six-remaining-items-e6ae742cc7.md]
issue: 'https://github.com/jfusco/the-office/issues/1411'
issues: ['https://github.com/jfusco/the-office/issues/1411']
---

Brain's nightly gate refuses a new claim while any run is recorded as active. In late November
one run stopped after its claim and stayed active, and each night after it was refused for that
same run. The Office's Brain worker runs `claim` and `complete` itself, but its prompt told it not
to impersonate the original author and left interrupted runs to Brain's gate, so every later
worker returned `blocked`. The Office's own read-back of a stopped run is read-only and could not
release it either. No run is stuck today.

Brain already has the release: `nightly.mjs failed --run-id <id> --reason <code>`. It takes the
exact active run ID, refuses a run whose publication succeeded, clears the active run and starts
Brain's one-hour backoff. Brain's own rule is to reconcile an interrupted original run by its ID
rather than take it over. Recording that run failed under its own ID is such a reconciliation;
continuing it would be the takeover.

The fix is wording only. A new prompt rule (`server/maintenance/brain/stopped-native-run.ts`)
tells the worker when it may run that command, and the sentence that gave reconciliation to
Brain's gate now names the rule as its one exception. No harness check, stored field, route or
operator command was added, and nothing changed in the Brain repository.

## The three conditions

The worker releases a run only when it positively reads all three.

The author ended. The first draft asked the session inventory to show this. It cannot: the
inventory lists only live sessions, so a dead author simply disappears, and the rule treated
absence as no proof. As written it would never have released anything. The rule now asks for the
one positive record that exists, the Office's work log entry for that Brain worker with the same
session ID, a terminal status and an end time, and uses the inventory and process list only to
confirm nothing of the author survives.

Nothing was published: no pull request, open or merged, no pushed branch, and no published
outcome in Brain's publication record. An open pull request is a publication still in progress
and stays with a person.

No work was left: no checkout registration, worktree or branch of the run, and a clean primary
checkout. This is narrower than the decision it implements, which said only "stopped without
publishing". Brain refuses to reuse a branch registered to another run, so a later night would
start the same work under a new branch and could publish it twice. Brain registers a checkout
before it creates the branch or worktree, so the registration is the evidence to read.

## After the release

The worker reads `status` back and goes on only when no run is active and the last failure names
that run. It then claims once and returns what that claim gave. Brain's backoff normally refuses
it, and the night ends `skipped`. Brain checks a completed date and the retry limit before the
backoff, so the rule asks for the reason exactly as Brain gave it; the Office accepts a skipped
night only for those three exact reasons.

The rule asks for no receipt. An uncertain receipt on a skipped night stops the run for read-back,
which would have turned a successful release into a blocked night. An unconfirmed release returns
`blocked` instead.

## Limits

- The night that releases a run does no nightly work; the next night claims normally.
- A run that died after creating a checkout, opening a pull request or dirtying the primary
  checkout still needs a person.
- The rule is followed by a model, not enforced by the harness. Brain's command is the one hard
  guard: it refuses a published run.
- It cannot be observed live until a run sticks again.

## Review

Two other models read the first draft. One showed that an uncertain receipt would block a
successful release and that local work was unsafe to leave behind. The other showed that the
author condition could not be read and that the backoff refusal was not guaranteed. The
implementation review found the author condition independently and added the work log as its
evidence.

## Files

- `server/maintenance/brain/stopped-native-run.ts`
- `server/maintenance/brain/brain-maintenance.ts`
- `tests/unit/maintenance/brain/stopped-native-run.test.ts`
- `docs/office-process.md`
