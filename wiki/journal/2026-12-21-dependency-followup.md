---
date: 2026-12-21
topics: [releases-and-incidents]
issue: 'https://github.com/jfusco/the-office/issues/2237'
plans: [2026-12-21-upgrade-the-npm-provenance-verifier-dependency-5d6f8e48ed.md]
issues: ['https://github.com/jfusco/the-office/issues/2237']
---
# Upgrade the npm provenance verifier dependency

Sigstore 4 transitively selected affected glob and minimatch versions. Sigstore 5.0.3 supports corrected versions through its own dependency tree and requires Node 24.15. Update the declared Node floor and the workflows that install project dependencies. Validate type compatibility, the frozen lockfile and existing provenance and release tests. Deploying this revision requires a supported Node 24 runtime.

See `pnpm-lock.yaml` and the [plan](../plans/2026-12-21-upgrade-the-npm-provenance-verifier-dependency-5d6f8e48ed.md).
