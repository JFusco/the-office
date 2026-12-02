---
topics: [delivery-and-recovery]
plans: [2026-12-01-office-1014-plan-4ee33f3f7d.md]
issue: 'https://github.com/jfusco/the-office/issues/1014'
issues: ['https://github.com/jfusco/the-office/issues/1014']
---

# Confirm Slack root URL labels during read-back

Office [#1014](https://github.com/JFusco/the-office/issues/1014) covers an
original Accessibility Standards GH-22 merge notice that stayed uncertain
because Slack omitted the slash from a root URL's visible hostname label.
The same destination can now compare equal when its label is the exact
hostname. The matcher keeps the literal destination in the message body
comparison, and the ordinary Slack verifier keeps its identity and receipt
checks. The distinct CMS preview rendering remains tracked in
[#1015](https://github.com/JFusco/the-office/issues/1015).

An isolated fixture drives the scheduled read-back through the ordinary
verifier. It checks that the original delivery, notice and outbox item settle
and that the earlier failure stays in the event history. Changed destinations,
non-root URLs with omitted path details, custom labels and changed surrounding
text leave the delivery uncertain and the outbox item open. Every fixture
performs one read and zero sends.

The release owner will verify the original delivery and matching outbox item
after deployment. A completed automatic read on the activated release counts
as the single live attempt.
