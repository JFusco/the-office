---
topics: [releases-and-incidents]
plans: [2026-12-18-revalidate-a-preserved-merge-against-its-repository-identity-e29712a60c.md]
issues: ['https://github.com/jfusco/the-office/issues/2184']
issue: 'https://github.com/jfusco/the-office/issues/2184'
---

# Checking the identity behind a generated graph

A rehearsal in an empty Git repository lacked both a remote and a commit at HEAD. Its wiki generator omitted labeled references. A delivery writer correctly stopped before committing when the real graph differed. Setting only HEAD in an isolated copy reproduced the worker's result twice and both integrity checks passed.

The harness now checks the retained index against the mechanical merge and the old selection against the original override. A single operator decision can supersede the incorrect expectation. The original worker and refusal stay on record. Another claimed writer verifies the generated graph in the real repository and supplies fresh checks. Publication and independent review still follow the ordinary delivery process.
