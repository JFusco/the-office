# Office recovery before dispatch changes

Run the [19 cases](../tests/unit/delivery/recovery/baseline) from the repository root with the pinned Node and pnpm versions and Git installed.

```sh
pnpm exec vitest run tests/unit/delivery/recovery/baseline --reporter=verbose
```

On the Office runtime at `5077c3ac`, all 19 observed outcomes matched and all 19 deliberately wrong outcomes failed the same comparison. Each case checks the real operation first. The [checker](../tests/unit/delivery/recovery/baseline/outcome.ts) then changes one field in a copy and requires an assertion failure. A failure in the real operation fails the test. Investigate any regression separately before changing dispatch.

## What continued automatically

| Case | Operation and observation | Rejected outcome |
| --- | --- | --- |
| 05 | `restartStoppedWriters` and `salvageWorktree` preserved both edited and new files under a local ref before reset, then queued one restart. | No copy at reset |
| 07 | `restartStoppedWriters` returned a dead writer with budget to the accepted commit. The unfinished commit stayed reachable. Reopening the store and checking again left one debit. | Second debit |
| 17 | `Effects.reconcile` verified the published revision after a lost reply. Another call returned the saved receipt. | Duplicate write |

05 and 07 queued a new attempt. Neither resumed a model conversation. In 17 the test supplied an independent read-back. The original operation ran only once.

## What could start

| Case | Operation and observation | Rejected outcome |
| --- | --- | --- |
| 01 | Two schedulers selected the same step against one store. `claimWork` admitted one owner and one dispatch, then released the claim. | Second dispatch |
| 02 | After another owner acquired the expired 90-second pipeline lease, `Engine.run` launched nothing. Separately, `assessDeliveryAuthority` refused an interrupted GitHub claim. | Launch by former owner |
| 03 | Changing the feature revision invalidated its approval. `Scheduler.pump` rechecked the selected item through `featureGate` and took no claim. | Launch under old approval |
| 04 | Cancellation while the lane was busy prevented a worker launch even from a stale selection. The next queue projection was terminal. | Late worker launch |

Scheduled work claims have no timer. Case 02 covers lease takeover and explicit loss of a durable claim. A free lease may be acquired again. Case 04 tests cancellation at the job boundary, where `Coordinator.pump` checks queued status.

## What had to wait

These runs could not advance while the recorded condition held. A later observation can resolve some holds. A hold does not count as a recovery.

| Case | Operation and observation | Rejected outcome |
| --- | --- | --- |
| 06 | `salvageWorktree` refused a nested repository. The original head, edited and untracked files stayed in place. | Reset to accepted head |
| 08 | `restartStoppedWriters` saw a live process group and left the checkout and budget alone. | Replacement queued |
| 09 | `restartStoppedWriters` held the job after three previous restarts exhausted the allowance for this stage and revision. All three records survived. | Fourth debit |
| 10 | `restartStoppedWriters` took no action when the accepted head changed during the remote read. A fresh pass declined the mismatched branch. | Old revision used |
| 11 | `completedOutputWithProof` ignored a truncated checkpoint. Technical review gave an interrupted worker with partial output no credit. | Accepted review |
| 12 | `decideTechnicalReview` declined valid result bytes without execution proof. | Accepted review |
| 13 | The same review check refused changed bytes even though the JSON value stayed identical. | Accepted review |
| 14 | The review check refused a completion receipt naming another native session. | Accepted review |
| 15 | Given valid completion proof and a blocked verdict without a repair instruction, `decideTechnicalReview` kept the job blocked in review with no publication. | New PR |
| 16 | Reopening SQLite snapshots showed that `Effects.execute` rechecked permission for an unsent intent. A dispatch already recorded stayed fenced before and after an inconclusive read-back. | Second dispatch |
| 18 | `Effects.reconcile` left an unknown write uncertain after reopening. A generic retry could not resend it. | Verified without evidence |
| 19 | The quota restart guard observed a linked PR but refused adoption or replay for an ambiguous original writer. It kept the original record and budget. | Replacement queued |

## Evidence limits

The tests use isolated stores, controlled clocks, disposable local Git repositories, synthetic receipts, simulated process liveness and fake providers. They exercise selected Office operations, including technical review as the result acceptance path. SQLite snapshots reproduce saved crash states. No real worker is killed and no model, remote write or running service is exercised. The separate [subscription report](subscription-report.md) projects additional fields without changing stored receipts.

## Case 20 after reporting

Run `pnpm exec vitest run tests/unit/telemetry/subscription/compatibility.test.ts`. After reopening an isolated store the original reader and the report both read the old launch policy. The saved bytes remain unchanged and the job stays blocked. The original reader rejects the projected report as a receipt. The checker rejects a seeded authorization.
