---
topics: [delivery-and-recovery]
plans: [2027-01-01-separate-brain-dependency-delivery-from-nightly-observations-8e8a217479.md]
issue: 'https://github.com/jfusco/the-office/issues/2690'
issues: ['https://github.com/jfusco/the-office/issues/2690']
---

# Separate Brain dependency delivery from nightly observations

[Issue #2690](https://github.com/JFusco/the-office/issues/2690) records the reason for this change.

The [Brain maintenance assignment](../../server/maintenance/brain/brain-dependency-merges.ts) supersedes older automerge wording. Office delivery owns both Pin Courier and retained Dependabot PRs. Nightly maintenance records observations without treating bot identity as proof of who merged. Unattributed observations stay distinct from the run's own uncertain writes. See the [delivery process](../guides/office-process.md). The revised prompt takes effect when this change is deployed.

## Evidence

See tests/unit/maintenance/brain/brain-dependency-merges.test.ts and tests/unit/maintenance/brain/brain-result-stop.test.ts. The [decision](../topics/delivery-and-recovery.md) and [executed plan](../plans/2027-01-01-separate-brain-dependency-delivery-from-nightly-observations-8e8a217479.md) describe the boundaries.
