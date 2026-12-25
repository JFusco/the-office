---
topics: [delivery-and-recovery]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/2335'
issues: ['https://github.com/jfusco/the-office/issues/2335']
---

# Check the GitHub runner against the reviewed source

The [launch audit](../../docs/model-launches.md) stopped after the [runner](../../server/github/metered-runner.ts) began recording failed invocations. The new observer records evidence for the caller. The caller still selects the command and the runner still forwards it once. The [inventory](../../scripts/model-launches/inventory.tsv) retains that classification with the reviewed source fingerprint.

The [dispatch test](../../tests/unit/tooling/model-launches/inventory.test.ts) now checks the actual source as well as the route metadata. An unreviewed edit leaves both an unmapped policy and a stale entry. Review the runner before accepting another fingerprint.
