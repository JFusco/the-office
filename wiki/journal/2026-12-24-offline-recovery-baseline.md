---
date: 2026-12-24
topics: [delivery-and-recovery]
plans: [2026-12-24-establish-the-offline-recovery-baseline-56ab147a11.md]
issue: 'https://github.com/jfusco/the-office/issues/2290'
issues: ['https://github.com/jfusco/the-office/issues/2290']
---

# Establish the offline recovery baseline

Before changing dispatch, we checked when interrupted work can restart and when it must wait. The [19 cases](../../docs/recovery-baseline.md) preserve the difference between a new attempt, a verified external write and a blocked run. Each case also rejects one deliberately incorrect result. The running service and its permissions are unchanged.
