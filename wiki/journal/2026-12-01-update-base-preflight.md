---
topics: [delivery-and-recovery]
plans: [2026-12-01-retry-a-proven-update-base-preflight-read-09d98cd4b7.md]
issue: 'https://github.com/jfusco/the-office/issues/974'
issues: ['https://github.com/jfusco/the-office/issues/974']
---

# One read retry before a base-update writer starts

Accessibility Standards #33 stopped with HTTP 499 after its issue card had been observed in progress. Its update-base claim ended before another developer worker started. Three earlier writer restarts were already recorded. The old stop did not identify the failed command.

The harness now records which preflight read failed under the original claim. The same job can spend one read attempt after 30 seconds. A claimed retry verifies the published candidate, current issue owners and applicable board reads before ordinary stage admission. Once a claim starts a board write, a later failure in that claim cannot supply preflight evidence. A repeated preflight failure leaves the second diagnostic and an exhausted read allowance for follow-up.

The on-disk fixture exercises the original second-card failure and the subsequent admitted worker using injected providers. It also covers mutation and read-back failures, an active writer, changed ownership and refs, restart timing and exhaustion. [Restart fixture](../../tests/unit/delivery/attempts/recheck-base-preflight.test.ts)
