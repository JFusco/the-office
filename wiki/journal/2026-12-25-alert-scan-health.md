---
topics: [delivery-and-recovery]
issue: 'https://github.com/jfusco/the-office/issues/2326'
issues: ['https://github.com/jfusco/the-office/issues/2326']
---
# Report Dependabot alert scan health

Alert scan health separates a complete empty scan from a limited poll or a failed read. It preserves the previous completed counts, counts repeated failures and never consumes the interval clock. The deployment health check stays lightweight.

[Issue 2326](https://github.com/JFusco/the-office/issues/2326) covers this change. See [the focused test](../../tests/unit/delivery/intake/dependabot/alert-scan-health.test.ts) and the [topic](../topics/delivery-and-recovery.md).
