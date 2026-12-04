---
topics: [session-evidence]
plans: [2026-12-03-bind-cec-qa-decision-inputs-to-their-recorded-digests-d144cc5bdc.md]
issue: 'https://github.com/jfusco/the-office/issues/1220'
issues: ['https://github.com/jfusco/the-office/issues/1220']
---

# CEC QA artifact reads

The access-plan continuation and closed-plan inspector now parse the buffer that the store reader hashed. Both apply the QA size limit before JSON parsing and record the path and digest in their original order. The continuation still checks the files for changes inside its transaction, and the inspector still checks them before returning its proof.

Isolated tests counted two reads of the plan before reducer inspection on the previous implementation. Both entry points now read it once before inspection and once afterward for freshness. The tests also exercise a separate Store root, malformed JSON and the 4 MiB QA limit. [Office #1220](https://github.com/JFusco/the-office/issues/1220)
