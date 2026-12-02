---
topics: [delivery-and-recovery]
plans: [2026-12-02-verify-the-tracked-alert-before-the-first-writer-6da5194e3a.md]
---
# Check the exact tracked alert before the first writer

Queued tracking tickets could consume an implementation assignment after GitHub had already fixed the alert. The delivery claim now reads the exact alert, verifies the marked issue and checks the original job again before starting work. A fixed observation survives a restart on the original job. A later actionable reopen can admit that job after fresh checks. A covering delivery takes responsibility for closeout.

Isolated coverage exercises both writer counts, quota deferral, changed ownership, scheduler progress, a closed issue on a Ready card and restart with the old claim still present. The implementation and tests live under `server/delivery/intake/dependabot/` and `tests/unit/delivery/intake/dependabot/`.

Startup also saves the validated alert identity for historical queued jobs before the scheduler filters them. Retirement checks ticket holds and active alert intake on both sides of its issue read.
