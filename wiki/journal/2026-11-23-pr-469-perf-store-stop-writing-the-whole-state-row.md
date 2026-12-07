---
pr: 'https://github.com/jfusco/the-office/pull/469'
issue: 'https://github.com/jfusco/the-office/issues/470'
issues: ['https://github.com/jfusco/the-office/issues/470']
topics: []
plans: []
draft: github-reconciliation
---

# PR #469: perf(store): stop writing the whole state row

## Why

- Auto-drafted from the merged pull request; add durable rationale when the PR does not carry it.

## What changed

- perf(store): stop writing the whole state row
- docs(store): describe parts, the rollback floor and recovery
- fix(store): judge the state row on what is saved
- Merge remote-tracking branch 'origin/main' into codex/340-retire-state-row
- fix(store): close the two-writer and failed-undo gaps
- fix(store): hold two writers to what is saved
- test(store): pin the cost after an unrelated commit
- Merge remote-tracking branch 'origin/main' into codex/340-retire-state-row

## Files

- `README.md`
- `docs/office-process.md`
- `server/release/fenced-start-writes.ts`
- `server/store/saved-state.ts`
- `server/store/start-state-keys.ts`
- `server/store/state-parts.ts`
- `server/store/store.ts`
- `tests/unit/incidents/sync-incidents.test.ts`
- `tests/unit/release/fenced-start-state-row.test.ts`
- `tests/unit/release/snapshot-stores.test.ts`
- `tests/unit/store/previous-release-state.test.ts`
- `tests/unit/store/previous-state-parts-fixture.ts`
- `tests/unit/store/read-saved-state.test.ts`
- `tests/unit/store/saved-state.test.ts`
- `tests/unit/store/start-state-keys.test.ts`
- `tests/unit/store/state-parts-failed-undo.test.ts`
- `tests/unit/store/state-parts-two-writers.test.ts`
- `tests/unit/store/state-parts.test.ts`
- `tests/unit/store/store-open.test.ts`
- `tests/unit/store/store-parts-transaction.test.ts`
