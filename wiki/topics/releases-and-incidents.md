# Releases and incident recovery

The [deployment backup preview](../journal/2026-12-12-preview-deployment-backups.md) keeps both sides of a schema or membership change, including the last successful backup of a retired store. Any cleanup still needs a verified restore and a first operator review of the exact list and policy.

An investigation of a leftover helper process that closed because its work finished stays closed on later passes; the rule waits only while the investigation is queued or being worked. [A closed leftover-helper investigation stays closed](../journal/2026-12-07-closed-leftover-helper-investigation-stays-closed.md)

An investigation of a failed hand-off Harper sent for a follow-up is kept as history once that follow-up has moved on from needing input; nothing else could settle it, and no lesson is recorded. [A failed hand-off is kept as history once its follow-up has moved on](../journal/2026-12-06-failed-hand-off-kept-as-history-once-its-follow-up-moved-on.md)

An investigation whose source is a failed follow-up about another investigation is kept as history without waiting for its ticket to finish; no lesson is recorded and its queued retrospective is dropped, whichever rule closed it. [Investigations a follow-up chain opened are kept as history](../journal/2026-12-06-chain-investigations-kept-as-history.md)

A failed run of Harper's follow-up about an IT investigation opens no new investigation, and the IT diagnostics a worker prompt carries are capped at a fixed character budget, so one stopped run can no longer start a chain or push a prompt past the provider's input limit. [A failed follow-up opens no new investigation](../journal/2026-12-06-failed-follow-up-opens-no-investigation.md)

A response schema sent to a model must pass the local strict check, which refuses `oneOf` as well as optional properties; a model returns a union of objects as one flat object that the harness converts. [Morgan's reply schema was refused by the provider](../journal/2026-12-05-reply-schema-refused-by-provider.md)

The deploy controller uses exact-commit release artifacts and an idle fence so a release can be installed with a durable record of the active service revision. The incident ledger records why work stopped, connects a repair to a release, and verifies the result from work resumed after that release.

A resume after a fix goes through one of the Office's existing handlers, named by the fix's route, once per subject and fix. Every route is dispatched except `retry-checkpoint` and `reconcile-maintenance`, which are left out by decision for the reasons their inventory rows give. The last route added was [the assignment review's resume](../journal/2026-11-24-assignment-review-resume.md), which keeps the review's recovery counters and replenishes no spent budget.

The controller pin can lag behind the service release, and the pinned release validates the local config with its own rules as it starts. Every launch therefore [checks the controller's start-up first](../journal/2026-11-27-controller-start-check.md): a config that release rejects is refused with nothing written, instead of leaving a STOP.

These changes landed as separate increments. The fence and release identity precede the controller. Incident observation and repair binding precede outcome verification. A merged fix and an observed running release provide different evidence.

An incident's identity is its cause's fingerprint. For a cause the harness wrote, that fingerprint includes its normalized text, in which occurrence details (paths, ticket keys, identifiers, times and numbers) become placeholders. A detail left in the text splits one cause into many incidents, as GitHub request IDs did until [rate-limit stops were grouped](../journal/2026-11-24-rate-limit-incident-grouping.md).

Incident evidence is redacted before anything keeps it. Where an edit to it begins and ends depends on the JSON string depth of the text. That depth is read once from the original text, and those edits are chosen there before the shared sanitizer runs, so [no credential survives a serialized shape](../journal/2026-11-26-evidence-redaction-gaps.md) and the result never depends on an earlier edit's offsets.

## Evidence

- [Deployment](../../docs/deployment.md), [the incident ledger](../../docs/incidents.md) and [Office process](../../docs/office-process.md)
- [Exact-commit builds](https://github.com/JFusco/the-office/pull/318), [deployment fence](https://github.com/JFusco/the-office/pull/338), [deploy controller](https://github.com/JFusco/the-office/pull/361), [incident ledger](https://github.com/JFusco/the-office/pull/364), and [resume verification](https://github.com/JFusco/the-office/pull/462)

## Evidence for recovery and learning

After conflict updates, the accepted worker and current Lead can identify a new advisory that the earlier review could not see. The Office owns publication and independent review. At verified closeout, Harper receives the evidence of the correction even when an operator intervened between observations. See [PR recovery and learning](../journal/2026-12-18-autonomous-pr-recovery.md).

For an interrupted handoff, identify which operation actually ran. The harness checks current authority and preserves uncertain effects. Harper separates publication, native completion and the evidence that survived in the Office. See [recovery after an interrupted handoff](../journal/2026-12-18-recovery-handoffs.md).

[Recovering an interrupted base update](../journal/2026-12-18-operator-base-recovery.md) describes the evidence needed for an expired writer refusal, a missed board transition and a wiki merge during the last allowed update. All three decisions apply to a single original attempt. The ordinary retry and merge rules remain in force.

[Generated graph identity](../journal/2026-12-18-revalidate-preserved-merge.md) records why an unchanged mechanical merge can be correct when the rehearsal lacked repository identity.

[Ownership before a preserved writer starts](../journal/2026-12-18-wiki-owner-wait.md) explains how the scheduler keeps a temporary ownership gap from creating another Block episode and how to verify a prior return.

- 2026-12-21 — Upgrade the npm provenance verifier dependency. [Journal](../journal/2026-12-21-dependency-followup.md)
