---
date: 2026-12-21
topics: [context-wiki-and-ci]
plans: [2026-12-21-recover-wiki-merges-after-temporary-read-failures-d3c9cc94b6.md]
issue: 'https://github.com/jfusco/the-office/issues/2232'
issues: ['https://github.com/jfusco/the-office/issues/2232']
---
# Recover wiki merges after temporary read failures

Concurrent hourly sweeps failed at discovery during GitHub outages and shared user throttling.

Use repository access for discovery, spread the scheduled sweeps and verify the outcome of a failed merge without repeating it.

See `scripts/wiki/lib/merge-reads.cjs` and the [plan](../plans/2026-12-21-recover-wiki-merges-after-temporary-read-failures-d3c9cc94b6.md).
