---
topics: [context-wiki-and-ci]
plans: [2027-01-01-share-external-link-behavior-across-work-screens-db48304381.md]
issue: 'https://github.com/jfusco/the-office/issues/2729'
issues: ['https://github.com/jfusco/the-office/issues/2729']
---

# One external link rule for Work screens

[Issue 2729](https://github.com/JFusco/the-office/issues/2729) followed
the [file organization review](../guides/architecture-audit.md#review-ownership-across-the-project).
Azure operations and ticket details had identical renderers. The queue
imported its PR link from the ticket screen. Opus 5.6 and Fable 5.2
reviewed the [plan](../plans/2027-01-01-share-external-link-behavior-across-work-screens-db48304381.md)
before implementation.

## Ownership

[WorkLink](../../src/work/WorkLink.tsx) chooses between an external link
with a decorative icon and a plain label. It preserves the original URL,
case-sensitive prefix checks and new-tab behavior. The prefix check
controls presentation and does not validate the destination.

[Azure operations](../../src/work/AzureOperations.tsx) and
[ticket details](../../src/work/TicketDetail.tsx) still choose which
URLs and labels to show, including whether a failed check is eligible.
In [queue ticket details](../../src/work/QueueTicketDetail.tsx) only
the PR uses this rule. Applying it to queue evidence would turn relative
Office artifact links into plain text.

## Verification

- The [17 renderer cases](../../tests/unit/ui/work/work-link.test.ts)
  passed against the original export and again after extraction. The
  final focused run passed 79 tests. All 21 synthetic render comparisons
  produced identical HTML across the change.
- The [queue scenario](../../tests/browser/ticket-timeline.spec.ts)
  checked the exact PR link and a project-specific artifact. Six
  [drawer scenarios](../../tests/browser/drawers.spec.ts) passed.
  A temporary Chromium check reached the PR using Tab, confirmed a
  visible focus outline and verified that a rejected URL left only
  the label. No external link was followed.
- The production build and architecture check passed. The change added
  no untested module, dependency cycle or architecture violation.
