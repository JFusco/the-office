---
title: The Overseer is removed
date: 2026-12-10
topics: [releases-and-incidents]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/1504'
issues: ['https://github.com/jfusco/the-office/issues/1504']
---

The Overseer was a repair runner built to work outside the Office service, so that it could act
when the service itself was broken. Joe abandoned it. This change removes the runner and everything
built only for it, and leaves the incident ledger and the deploy controller as they were.

## Why it went

- It never repaired anything. The runner only observed, and its model readers and the stale-state
  settlement shipped disabled behind gates that were never opened.
- It was the one exception to the rule that the Office has a single runtime, and it carried a
  launcher, a guest VM, a sandbox runtime dependency and Office routes that nothing else used.

## What was removed

- The runner: `server/overseer/` and `server/overseer.ts`, the contract `src/contracts/overseer.ts`,
  the tests under `tests/unit/overseer/` and `tests/host/overseer/`, the launcher sources and the
  five launcher, installer and guest build scripts under `scripts/`, the three `build:*` package
  scripts, and the `pnpm office overseer` command.
- The dependency `@anthropic-ai/sandbox-runtime`, with the lockfile entries only it needed.
- The Office's side of it: the runner report and failure routes, the incident notices served in
  every project's outbox, stale-state settlement (`server/incidents/settlement/` and its route,
  contract and validity check), the `runner` incident source, the `housekept` state, the
  `runner-failure`, `stale-state-settled` and `housekeeping-lapsed` events, and an incident's
  `settlements`.
- The Overseer branches in code that stays: the Overseer actor and incident binding in Slack
  supersession, conversation reconciliation and incomplete-history retirement, and the "Retired by
  the Overseer" wording in the IT follow-ups panel.
- The guide `docs/overseer.md` and the runner playbook under `docs/overseer/`.

## What stays

- The incident ledger, repair waits, resume after a fix, the incident sources, dismissal, the
  evidence packet and `pnpm office incident`, with the same behaviour.
- Slack supersession and incomplete-history retirement as an operator records them, and
  `reconcileConversation`, which now takes only the retry it is given.
- The deploy controller. Its guide moved to `docs/deployment.md`, and the incident guide to
  `docs/incidents.md`; both were sections of `docs/overseer.md`.

## Dead code fixed with it

- `Recorded` in `server/incidents/record-event.ts` and `ObservedSubject` in
  `server/incidents/candidates.ts` are no longer exported. The settlement code was their only
  importer.
- The unused `vite` local in `server/office/http/api-routes.ts` is removed.

## Left in place

- The `runner_halt` table in the Office control database. The code that created it lazily is gone,
  and the control database has no migration path that could drop it, so an existing database keeps
  the unused table.
- The incident states `triaged`, `needs-joe` and `abandoned`. They were in the ledger before the
  runner and nothing writes them.

No reader is kept for what the runner or a settlement could have saved. The running Office's
ledger held no `runner` incident, no `housekept` incident and no settlement (read-only check,
2026-12-10), and no release ever saved a runner notice into a project's outbox. A ledger that did
hold a runner incident would have its subject cleared by the next observation pass, like any stop
that is no longer reported, and would keep its events.

## The wiki

The Overseer journal pages and archived plans were deleted. Each of the 19 Overseer pull requests
keeps a one-line page that names it, because the wiki sync drafts a new page for any merged pull
request that no journal page names. The plan ledger keeps one row for each deleted plan, marked
`superseded`, so plan discovery does not offer the same plans again. Older
journal pages still list `docs/overseer.md` among the files a pull request changed; that is what
the pull request changed at the time.

## Files

- `AGENTS.md`, `README.md`, `package.json`, `pnpm-lock.yaml`
- `docs/deployment.md`, `incidents.md`, `office-process.md`, `it-investigations.md`, `knowledge-loop.md`
- `scripts/ci/unit-test-scope.mjs`
- `server/cli.ts`
- `server/conversations/reconcile-conversation.ts`
- `server/conversations/slack/supersede-delivery.ts`, `supersession-proof.ts`
- `server/incidents/candidates.ts`, `cited-sources.ts`, `plan-sync.ts`, `record-event.ts`, `routes.ts`, `sync-incidents.ts`, `transitions.ts`
- `server/incidents/sources/collectors.ts`, `outbox-items.ts`
- `server/office/http/api-routes.ts`
- `server/operations/retire-history.ts`
- `server/scheduling/offices.ts`
- `src/contracts/history-retirement.ts`, `incidents.ts`, `slack-supersession.ts`
- `src/health/ITFollowUps.tsx`, `src/shared.ts`
