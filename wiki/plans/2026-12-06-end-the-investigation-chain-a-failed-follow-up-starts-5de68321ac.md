---
status: "implemented"
executed: true
evidence: ["tests/unit/it/investigations/follow-up-request.test.ts"]
source_tool: "repository"
source: "https://github.com/JFusco/the-office/issues/1348"
topics: ["releases-and-incidents"]
digest: "5de68321acf9b8900dc027e840a52bbce11039d10d1c247e8ae3da053e82035f"
---

# End the investigation chain a failed follow-up starts

## Problem

A failed follow-up about an IT investigation was itself a failed worker run, so it opened a new
investigation with a new identity. When the follow-up failed for a reason that could not change,
the chain never ended: on Dec 5 one stopped run produced 297 investigations in about ten hours.
The IT diagnostics in each worker prompt listed one follow-up per unresolved investigation, in the
current picture and again in each retained report, so the prompt grew with the chain until the
provider refused it at 1,048,576 characters.

## Change

1. `server/it/investigations/follow-up-request.ts`: recognises Harper's follow-up about an
   investigation by its harness-minted request id, or by a binding to a follow-up whose source is
   an investigation.
2. `server/it/investigations/candidates.ts`: a failed run of such a follow-up is not an
   investigation candidate.
3. `server/it/bounded-diagnostics.ts`: the IT diagnostics a prompt carries are serialised under a
   16,000-character budget. The run's own follow-up is kept first, then the newest; what is left
   out is counted.
4. `server/workers/worker-runtime.ts`: the prompt uses the bounded form.
5. `docs/office-process.md`: both rules.

## Not in this change

- Whether a failure that cannot change between attempts should be retried at all.
- The investigations the chain already opened. They stay as saved until a rule resolves them.

## Verification

- `tests/unit/it/investigations/follow-up-request.test.ts`: one stopped run opens one
  investigation however many times its follow-up fails.
- `tests/unit/it/bounded-diagnostics.test.ts` and `tests/unit/it/investigations/prompt-size.test.ts`:
  the diagnostics and the whole investigation task stay under the provider's limit.
