---
status: "implemented"
executed: true
evidence: ["pnpm-lock.yaml"]
source_tool: "codex"
source: "the-office-dependency-followup.md"
topics: ["releases-and-incidents"]
digest: "5d6f8e48ed0ede3922a8b33636baba6008e4262e01bd844fee6f04ac2c7c9edc"
---

# Upgrade the npm provenance verifier dependency

Sigstore 4 transitively selected affected glob and minimatch versions. Sigstore 5.0.3 supports corrected versions through its own dependency tree and requires Node 24.15. Update the declared Node floor and the workflows that install project dependencies. Validate type compatibility, the frozen lockfile and existing provenance and release tests. Deploying this revision requires a supported Node 24 runtime.
