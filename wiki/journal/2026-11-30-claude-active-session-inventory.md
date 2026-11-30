---
topics: [session-evidence]
plans: [2026-11-30-claude-active-session-inventory-6f89c99c49.md]
issue: 'https://github.com/jfusco/the-office/issues/923'
issues: ['https://github.com/jfusco/the-office/issues/923']
---
# Claude active-session inventory

Two completed background records with no process activity prevented Office from verifying Claude ownership. [Office #923](https://github.com/JFusco/the-office/issues/923) uses the native active listing and preserves process-exited background tasks that are still working or waiting for input. The bridge requires an unambiguous session identity before publishing its coverage. Its startup latch and each later ownership check keep their existing roles.
