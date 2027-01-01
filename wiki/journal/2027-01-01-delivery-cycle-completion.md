---
topics: [context-wiki-and-ci]
plans: [2027-01-01-finish-the-original-delivery-cycles-starting-with-conflict-repair-5c343b8b32.md]
issue: 'https://github.com/jfusco/the-office/issues/2704'
issues: ['https://github.com/jfusco/the-office/issues/2704']
---

# Completing the original delivery cycle cleanup

[Issue 2704](https://github.com/JFusco/the-office/issues/2704) covers the last
11 members of the original 202-file group. Opus 5.6 and Fable 5.2 reviewed
the [plan](../plans/2027-01-01-finish-the-original-delivery-cycles-starting-with-conflict-repair-5c343b8b32.md)
before implementation. Their review led to an independent check of stored
digests and explicit coverage of both correction history boundaries.

## Decisions

- Draft recovery imports only the conflict classifier. A passed publication
  can anchor a retry. The ordinary repair assessment still requires a blocked
  or failed result. Proof and retry checks stay with repair and recovery.
- Major-upgrade evidence verification is recursive. A new correction looks
  at all existing steps. Reopening a recorded correction stops at the step
  before it, preserving the history sealed by the original QA worker.
  Progression and queueing remain separate decisions.
- Bot observation and retry reconciliation call the same qualification
  policy as merge routing. A qualified ordinary bot can use the hosted-check
  path. A major upgrade still requires paired QA and independent review.
  Final write authorization remains in place.
- The CTO uses the conversation schemas only as types. Changing the import
  removed a static edge. The emitted JavaScript and the modules loaded in
  fresh processes were identical across this increment.

## Evidence

The counts cover the original 202 files still in cycles and edges inside
those remaining groups. The starting revision was `fdaae885`.

| Checkpoint | Files | Edges | Focused tests passed |
| --- | ---: | ---: | ---: |
| Before | 11 | 13 | — |
| Conflict repair | 8 | 10 | 497 |
| Major evidence | 5 | 7 | 183 |
| Automation | 2 | 2 | 203 |
| Conversations | 0 | 0 | 66 |

At each step the [architecture comparison](../guides/architecture-audit.md)
accepted the change and rejected the previous graph when compared in reverse.
The five other groups retained the same members, including the 20-file
board and Effects group. All moved function bodies matched their originals,
and the existing import paths returned the same functions as the new owners.

The correction test rebuilds the expected QA and reviewer digests from
artifacts and worker records. It passed against both implementations.
The separate historical paired-receipt test also passed. TypeScript and
391 tooling tests passed. The automated review flagged the existing raw
PR parameter at its new path. The explicit `any` count stayed at 635.

The standalone model-launch audit exited 1 on both revisions. Its 312
classifications, seven unmapped entries and four stale entries matched after
excluding line offsets. No inventory or validation rule changed.
