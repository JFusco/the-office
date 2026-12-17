---
topics: [delivery-and-recovery]
plans: [2026-12-14-office-merges-during-npm-publication-20481098db.md]
issue: 'https://github.com/jfusco/the-office/issues/1963'
issues: ['https://github.com/jfusco/the-office/issues/1963']
---

# Waiting for publisher workflows

For [GitHub delivery](../topics/delivery-and-recovery.md), the repository queue can coordinate automated writers while a direct Office merge still bypasses the queue. The harness can now check Release during current merge checks, including the preflight before dispatch. The project policy distinguishes direct pushes from Quality-triggered workflows. An absent or ambiguous receipt never establishes publication. See `tests/unit/delivery/readiness/publisher-wait.test.ts` for the release and waiting cases.
