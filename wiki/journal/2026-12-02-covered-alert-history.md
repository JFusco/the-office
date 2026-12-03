---
date: 2026-12-02
topics: [delivery-and-recovery]
plans: [2026-12-02-verify-a-covered-alert-against-an-exact-target-missing-locally-031b8b611d.md]
issues: ['https://github.com/jfusco/the-office/issues/1116']
issue: 'https://github.com/jfusco/the-office/issues/1116'
---

# Verify an alert fix when the checkout is behind

A covering PR can land before its merge commit or the latest target commit reaches the configured checkout. The alert poll now obtains missing Git objects in a temporary bare repository. Queued owner discovery and landed-fix verification use the same target SHA. Both run the native first-parent and lockfile checks. [Office issue 1116](https://github.com/JFusco/the-office/issues/1116)

A multi-commit PR may be rebased as several commits or squashed into one. Closeout uses the target branch update ending at the reported landing to identify its starting commit. This prevents an intermediate lockfile from being mistaken for the target’s state before the PR landed.

Incomplete history, a changed target, or a second plausible owner leaves the original pending. The existing signed assessment, checkout ownership and Effect checks still apply.

The stopped original’s two checkout status reads run under a no-child, read-only macOS sandbox. Closeout requires complete native status evidence with no attempted helper. A blocked helper, unavailable protection, or a submodule that requires a child status read leaves a durable pending diagnostic on the record.
