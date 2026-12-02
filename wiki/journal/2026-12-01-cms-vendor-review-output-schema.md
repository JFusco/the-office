---
topics: [delivery-and-recovery]
plans: [2026-12-01-cms-vendor-review-output-schema-584630d6b5.md]
issue: 'https://github.com/jfusco/the-office/issues/1002'
issues: ['https://github.com/jfusco/the-office/issues/1002']
---

# CMS vendor-review output schema

Codex rejected the CMS weekly vendor review before returning findings because its strict response schema included the URI format. The finding contract now validates the source URL with Zod before projecting a required plain string into the Codex request. The same parser cleans accepted URLs, and the issue handoff revalidates saved findings.

The isolated weekly pump test reads the output schema file passed to the Codex runner. It verifies that well-formed URLs persist, including a URL that needs whitespace cleanup. Malformed and missing URLs stop the review at the source URL field before a result can be saved or handed off. The original stopped run and outbox entry await a separate recovery decision. [Office issue 1002](https://github.com/JFusco/the-office/issues/1002)
