---
title: "Separate Harper authorization from project stores"
topics: [planning-and-learning]
plans: [2026-12-27-separate-harper-authorization-from-project-stores-32539f6546.md]
issue: 'https://github.com/jfusco/the-office/issues/2458'
issues: ['https://github.com/jfusco/the-office/issues/2458']
---

# Separate Harper authorization from project stores

[Issue 2458](https://github.com/JFusco/the-office/issues/2458) lets an operator keep project databases in the existing Office installation while placing Harper authorization outside Git. The service selects the root. A supported project uses its own subdirectory for both staging and signing. Missing or unsafe authorization there disables that operation without searching a second location.

[Isolated checks](../../tests/unit/knowledge/brain/harper-authority.test.ts) cover a checkout-backed store, a synthetic signed transfer, directory substitution and grant replacement. [Setup and rollback](../../docs/knowledge-loop.md#harper-authorization-directory) keep activation separate from installation. This change grants no project permission by itself.
