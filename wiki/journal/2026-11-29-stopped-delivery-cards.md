---
topics: [delivery-and-recovery]
plans: [2026-11-29-show-stopped-deliveries-on-the-project-board-b233170c30.md]
issue: 'https://github.com/jfusco/the-office/issues/499'
issues: ['https://github.com/jfusco/the-office/issues/499']
---

# Show stopped deliveries on the board

A harness stop at PR review could leave the issue card in In review while the Office waited for Joe. The delivery scheduler now owns a separate request for each stop. It records the original issue card and lane, verifies its move to Block, and publishes a single comment. The next stage waits for the request to finish restoring the card or recognize a human move. The existing park and automatic retry paths retain their own rules.

[Fixture coverage](../../tests/unit/delivery/stopped-card/reconcile.test.ts) exercises recovery across a lost response, consecutive stops on the same head and human moves.
