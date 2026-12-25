---
topics: [delivery-and-recovery]
plans: []
issue: 'https://github.com/jfusco/the-office/issues/2346'
issues: ['https://github.com/jfusco/the-office/issues/2346']
---

# Use one plain line for Claude review choices

Claude Code sends structured events even when its answer is plain text. The [manual comparison](../../docs/subscription-review.md) keeps those events for verification. Asking Claude to copy a JSON wrapper added a formatting requirement, and enforcing it with a structured output tool would violate the one-turn, tool-free exercise.

The [reply contract](../../server/workers/subscription/review/reply.ts) uses the admitted client to offer and check the same four choices. Claude copies one line with the current request code and choice. Codex keeps its JSON schema. Both approaches use the same format for a given client.

[Prompt tests](../../tests/unit/workers/subscription/review/reply.test.ts) check all ten cases. [Admission tests](../../tests/unit/workers/subscription/review/selection.test.ts) keep malformed or stale replies on hold. A new comparison starts at case 01 and excludes previous attempts.
