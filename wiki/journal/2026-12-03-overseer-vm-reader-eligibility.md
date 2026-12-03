---
topics: [releases-and-incidents]
plans: [2026-11-27-phase-7-step-6-offline-eligibility-plan-da2ddcef71.md]
issue: 'https://github.com/jfusco/the-office/issues/818'
issues:
  [
    'https://github.com/jfusco/the-office/issues/818',
    'https://github.com/jfusco/the-office/issues/690',
    'https://github.com/jfusco/the-office/issues/811',
  ]
---

# Overseer Phase 7 Step 6 offline reader eligibility

The offline evaluator decides eligibility for an explicitly selected backend and reader. It checks separately established current identities against the evidence for the same configuration, source, case, boot and packet. It requires the shared guest observations and the selected reader’s effective restrictions and authentication. Existing macOS receipts retain the original eligibility decision.

The #808 receipt remains an audit record. The test replayed the exact bytes with SHA-256 `44fee75b1a29f7d43a1a7ef1059de49fd6e83eca432d511b260902a31795470b` and reproduced all 24 requirement scores. Both readers were refused. The device and sharing observations remain tracked in #690. Codex also needs the independently verified standalone sandbox proof in #811 and a separate model-command observation.

The independent recheck of `d59102a6-52cd-4140-9e93-82998a8e7412` passed seven repairs and found that the two Codex observations could still cite the same single-invocation boot. The focused successor `08faad4f-91cb-47cf-b186-2afb0684788b` verified the distinct-boot guard and reported no new findings. TypeScript and 43 focused tests passed on the reviewed code commit `73c0a4ab844f786c26a03dfded555c91e7c1ffd0`. The tests use synthetic evidence, an isolated ledger, an injected executor and retained receipt bytes.

Both readers stay disabled. Step 7 owns the trusted evidence loader and runner integration.
