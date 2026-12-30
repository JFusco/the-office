# Retiring incomplete historical records

An operator may explicitly accept an incomplete historical Brain maintenance record or blocked subprocess diagnosis through `POST /api/commands` with action `retire-incomplete-history` and a `historyRetirement` intent. The intent names each exact record and its SHA-256 over `JSON.stringify(record)` excluding its `retirement` field, includes a reason, and sets `acceptIncompleteHistory: true`.

The scheduler rechecks the original records, terminated process groups, related claims and unsettled external Effects before recording the disposition. A changed record or failed fence blocks the entire batch. An identical intent returns its existing request, including a failed request; it does not dispatch twice.

Retirement adds separate metadata. It preserves blocked/interrupted status, errors, native evidence, reports, counters and original checkpoints. It is administrative acceptance of incomplete history, not reconciliation, maintenance completion, a proved cause or an external-effect success. Retired records leave active follow-up and automatic diagnosis/read-back queues. New faults remain visible. Later normal maintenance still uses current ownership, native date/claim/retry gates and read-before-write deduplication; no fresh maintenance is dispatched by retirement.

## Published Brain run with missing Office history

For one exhausted, stopped Brain maintenance run whose original native publication has since completed, use the same command with a single maintenance target and `completedNative: true`. Supply the original run ID and digest, explicit acceptance and a reason. Do not combine it with `failedNative`. Omission keeps the normal refusal for a linked native run.

Office checks the original checkpoint, worker, run, author, report, publication files, capture dispositions and Git cleanup. It repeats the settlement and approval checks after remote reads. A failed check leaves history open. On success the disposition and the verified checkpoint result are saved together. The original error, retry evidence and incomplete-history warning remain. No work is replayed.

### A later worker reported the same active run

1. In `GET /api/office?project=brain`, locate the blocked, exhausted original in
   `maintenance.runs`. Match its `checkpointId` to the checkpoint that names that
   Office run in `runId`. Confirm that its original PM worker's session authored the
   native publication. Inspect later attempts whose returned ID, pre-dispatch
   gate, original receipt target or structured native refusal response names that
   run. A matching receipt target counts regardless of its action text. A gate
   observation alone can be excluded when the Office recorded completion under a
   different native ID and worker session.
2. Each later reference needs its own stopped checkpoint, exhausted run, distinct
   worker session and completed Office claim. Its saved pre-dispatch gate must show
   the original ID active for the later slot. Its original blocked maintenance result
   must independently record `active-run-needs-reconciliation` and just one refused
   native claim targeting that ID, with `verified: false` and `uncertain: false`.
   A claim receipt can use the `native-claim` ID with a claim description such as
   `Claim nightly run`. The detail can be the exact reason code, the affirmative
   wording `Refused before it took effect: active-run-needs-reconciliation`, or the
   native refusal response identifying the original author, slot, run and publication.
   The worker may have returned an explicitly empty native ID if its receipt and
   gate both identify the original. Leave incomplete or conflicting evidence blocked.
   Never edit receipts to make a request pass.
3. Compute the digest of the original Office record as described above. After
   explicitly accepting the missing history, submit one request to
   `POST /api/commands?project=brain`. Replace the placeholders with that Office
   run ID and digest. The later workers are evidence only.

   ```json
   {
     "action": "retire-incomplete-history",
     "historyRetirement": {
       "acceptIncompleteHistory": true,
       "reason": "I accept the original incomplete Office transcript and request verification of its native publication.",
       "targets": [{
         "kind": "maintenance",
         "id": "<original Office run ID>",
         "sha256": "<64 lowercase hex characters>",
         "completedNative": true
       }]
     }
   }
   ```

4. Follow the returned ID in `coordination.requests`. Acceptance queues verification.
   The Office checks the saved claims again at execution and after the publication
   reads. Changed evidence, an active worker, a competing publication, an unfinished
   conversation or handoff, an unsettled write, or an active retrospective for one
   of the attempts keeps the original open. A later attempt with any write of its
   own cannot qualify as a refusal.
5. Confirm that only the original checkpoint and run show completion and that
   `nativeCompletion.historicalEvidence` remains `incomplete`. The later records
   retain their dates, failures, receipts and retries. This procedure never starts
   another nightly run, republishes, changes the board or sends a notification.
   Failed native archives continue to use their separate safeguards.
