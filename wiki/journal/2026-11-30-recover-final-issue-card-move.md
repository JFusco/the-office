---
topics: [delivery-and-recovery]
plans: [2026-11-30-877-recover-an-interrupted-verified-final-issue-card-move-d66fb04519.md]
issue: 'https://github.com/jfusco/the-office/issues/877'
issues: ['https://github.com/jfusco/the-office/issues/877']
---

# Recover an interrupted final issue-card move

Office #877 covers the crash window after the original draft's issue card
reaches In review and its board Effect is verified, while the saved job still
shows an unfinished recovery. The next claim had continued to require the
earlier return revision, so Office treated its own move as a human edit.

The draft now records the field revision returned by the correlated mutation
and verifies it with an independent read. On restart, the original claim uses
the same candidate, push and issue card. The verified final revision can settle
its matching pending local row. Later edits and old receipts without the
mutation revision require a person to reconcile the original job.

The reopened SQLite fixtures exercise the plain unsent-draft path and the
stale-draft path from PR #873. They verify one candidate push and one final
issue mutation, with a separate refusal for a same-option human edit.
