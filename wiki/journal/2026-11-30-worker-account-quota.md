---
topics: [delivery-and-recovery]
plans: [2026-11-30-account-quota-routing-for-office-delivery-e9a965571a.md]
issue: 'https://github.com/jfusco/the-office/issues/931'
issues: ['https://github.com/jfusco/the-office/issues/931']
---

# Route eligible developer work after an account quota refusal

A stopped Accessibility writer and a fresh assignment both encountered the same Claude
subscription limit. The Office now records a confirmed refusal once for that subscription.
Eligible stages use the configured Codex model and effort under the original scheduler claim.

The independent Codex reviewer approved the revised plan after it required a native session-owner
check, a durable wait, same-job adoption of an existing PR and positive writer attribution. The interrupted writer keeps its original
failure, evidence and budgets. The process and fixtures document when a new run can proceed
and when existing provider state still needs read-back.

The independent implementation review found races at dispatch, when recording a wait, and
during recovery. It also found missing login and native draft checks. The resulting fixtures
switch the account during the last checkout read, cancel a job while its tool inventory is
loading, and open a PR while a restart is being considered. Each case checks the original
job's disposition and counts provider launches or external writes.
